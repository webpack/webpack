## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] name[21,22] +/-[22,23] num[23,24] }[24,25] export[25,31] default[32,39] name[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="b"
    body: BlockStatement[13,25]
      body: ReturnStatement[14,24]
        argument: BinaryExpression[21,24] operator="+"
          left: Identifier[21,22] name="b"
          right: Literal[23,24] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[25,42]
    declaration: Identifier[40,41] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(b) {
  return b + 1;
}
export default f;
```

## prints {"mode":"minify"}: code

```
function f(b){return b+1}export default f;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export default(function(f){return f+1});
```

## prints {"mode":"copy"}: code

```
function f(b){return b+1}export default f;
```
