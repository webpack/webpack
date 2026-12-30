## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] {[16,17] name[18,19] }[20,21] try[22,25] {[26,27] name[28,29] }[30,31] catch[32,37] ([38,39] name[39,40] )[40,41] {[42,43] name[44,45] }[46,47] finally[48,55] {[56,57] name[58,59] }[60,61] try[62,65] {[66,67] name[68,69] }[70,71] finally[72,79] {[80,81] name[82,83] }[84,85] try[86,89] {[90,91] }[91,92] catch[93,98] ([99,100] {[100,101] name[102,103] ,[103,104] string[105,108|106,107]="b" :[108,109] name[110,111] }[112,113] )[113,114] {[115,116] }[116,117] debugger[118,126] ;[126,127] throw[128,133] name[134,135] ;[135,136] function[137,145] name[146,147] ([147,148] )[148,149] {[150,151] return[152,158] ;[158,159] }[160,161] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body[0]: TryStatement[0,21]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,21]
      body: BlockStatement[16,21]
        body: ExpressionStatement[18,19]
          expression: Identifier[18,19] name="b"
  body[1]: TryStatement[22,61]
    block: BlockStatement[26,31]
      body: ExpressionStatement[28,29]
        expression: Identifier[28,29] name="a"
    handler: CatchClause[32,47]
      param: Identifier[39,40] name="e"
      body: BlockStatement[42,47]
        body: ExpressionStatement[44,45]
          expression: Identifier[44,45] name="b"
    finalizer: BlockStatement[56,61]
      body: ExpressionStatement[58,59]
        expression: Identifier[58,59] name="c"
  body[2]: TryStatement[62,85]
    block: BlockStatement[66,71]
      body: ExpressionStatement[68,69]
        expression: Identifier[68,69] name="a"
    finalizer: BlockStatement[80,85]
      body: ExpressionStatement[82,83]
        expression: Identifier[82,83] name="b"
  body[3]: TryStatement[86,117]
    block: BlockStatement[90,92]
    handler: CatchClause[93,117]
      param: ObjectPattern[100,113]
        properties[0]: Property[102,103] shorthand kind="init"
          key: Identifier[102,103] name="a"
          value: Identifier[102,103] name="a"
        properties[1]: Property[105,111] kind="init"
          key: Literal[105,108] value="b" raw="'b'"
          value: Identifier[110,111] name="c"
      body: BlockStatement[115,117]
  body[4]: DebuggerStatement[118,127]
  body[5]: ThrowStatement[128,136]
    argument: Identifier[134,135] name="a"
  body[6]: FunctionDeclaration[137,161]
    id: Identifier[146,147] name="f"
    body: BlockStatement[150,161]
      body: ReturnStatement[152,159]
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch {
  b;
}
try {
  a;
} catch (e) {
  b;
} finally {
  c;
}
try {
  a;
} finally {
  b;
}
try {} catch ({ a, b: c }) {}
debugger;
throw a;
function f() {
  return;
}
```

## prints {"mode":"minify"}: code

```
try{a}catch{b}try{a}catch(e){b}finally{c}try{a}finally{b}try{}catch({a,b:c}){}debugger;throw a;function f(){return}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
try{a}catch{b}try{a}catch(a){b}finally{c}try{a}finally{b}throw a;function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
try{a}catch{b}try{a}catch(a){b}finally{c}try{a}finally{b}throw a;function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
try{a}catch{b}try{a}catch(e){b}finally{c}try{a}finally{b}throw a;function f(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
try{a}catch{b}try{a}catch(a){b}finally{c}try{a}finally{b}throw a
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
try{a}catch{b}try{a}catch{b}finally{c}try{a}finally{b}throw a;function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
try{a}catch{b}try{a}catch{b}finally{c}try{a}finally{b}throw a;function f(){}
```

## prints {"mode":"copy"}: code

```
try { a } catch { b } try { a } catch (e) { b } finally { c } try { a } finally { b } try {} catch ({ a, 'b': c }) {} debugger; throw a; function f() { return; }
```
