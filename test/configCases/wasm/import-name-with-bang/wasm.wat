(module
  (type $t0 (func (result i32)))
  (import "./a!b.js" "f" (func $imported (type $t0)))
  (func $run (export "run") (type $t0) (call $imported)))
