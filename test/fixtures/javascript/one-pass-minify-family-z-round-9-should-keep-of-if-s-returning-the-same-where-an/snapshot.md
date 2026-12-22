## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] name[28,29] .[29,30] name[30,31] ;[31,32] if[32,34] ([34,35] name[35,36] )[36,37] return[37,43] name[44,45] .[45,46] name[46,47] ;[47,48] return[48,54] name[55,56] ([56,57] )[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,59]
      body[0]: IfStatement[16,32]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,32]
          argument: MemberExpression[28,31]
            object: Identifier[28,29] name="x"
            property: Identifier[30,31] name="y"
      body[1]: IfStatement[32,48]
        test: Identifier[35,36] name="b"
        consequent: ReturnStatement[37,48]
          argument: MemberExpression[44,47]
            object: Identifier[44,45] name="x"
            property: Identifier[46,47] name="y"
      body[2]: ReturnStatement[48,58]
        argument: CallExpression[55,58]
          callee: Identifier[55,56] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return x.y;
  if (b) return x.y;
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return x.y;if(b)return x.y;return g()}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return x.y;if(b)return x.y;return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b){return a||b?x.y:g()}
```
