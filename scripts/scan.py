"""Local, offline review of the isolated portfolio. Report findings by path, not secret value."""
import pathlib,re,sys
root=pathlib.Path(__file__).resolve().parents[1]
blocked={'node_modules','dist','.git','coverage'}
secret_patterns = {
 'private_key': r'-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----',
 'github_token':r'(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})',
 'cloud_key':r'(?:AKIA|ASIA)[A-Z0-9]{16}',
 'jwt':r'eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}',
 'credential_literal':r'(?i)(?:api[_-]?key|access[_-]?token|secret[_-]?key|password|service[_-]?role[_-]?key)\s*[:=]\s*["\x27][^"\x27\n]{12,}["\x27]',
 'database_uri':r'postgres(?:ql)?://[^\s]+',
}
prohibited_runtime = {'live_portal':r'(?i)insynchcs\.com|doxy\.me|zocdoc\.com','live_email':r'(?i)admin@oasisbehavioralnc\.com','production_asset':r'/__l5e/assets-v1/','backend_invocation':r'(?i)createClient\(|useServerFn\(|sendInquiry\(|fetch\(|XMLHttpRequest|navigator\.sendBeacon', 'dangerous_html':r'dangerouslySetInnerHTML|\.innerHTML\s*=|document\.write\(', 'dynamic_execution':r'\beval\s*\(|new\s+Function\s*\(', 'storage':r'localStorage\.|sessionStorage\.|document\.cookie'}
files=0;hits=[]
for f in root.rglob('*'):
 if not f.is_file() or set(f.relative_to(root).parts)&blocked:continue
 rel=str(f.relative_to(root))
 if f.name.startswith('.env') or f.suffix in {'.pem','.key','.sql'}:hits.append((rel,'prohibited-file'))
 if f.suffix not in {'.ts','.tsx','.css','.json','.js','.md','.html','.txt','.svg','.toml'} or f.name=='scan.py':continue
 files+=1
 try:s=f.read_text()
 except UnicodeDecodeError:continue
 for name,pat in secret_patterns.items():
  if re.search(pat,s):hits.append((rel,name))
 if rel.startswith('src/') or rel.startswith('public/'):
  for name,pat in prohibited_runtime.items():
   if re.search(pat,s):hits.append((rel,name))
print(f'Checked {files} text files for secret patterns and operational references.')
for file,kind in hits:print(f'{kind}: {file}')
print(f'{len(hits)} findings.')
sys.exit(bool(hits))
