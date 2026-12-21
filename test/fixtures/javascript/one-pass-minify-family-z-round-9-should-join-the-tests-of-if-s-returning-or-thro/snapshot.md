## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] name[28,29] .[29,30] name[30,35] ;[35,36] if[36,38] ([38,39] !/~[39,40] name[40,41] )[41,42] return[42,48] name[49,50] .[50,51] name[51,56] ;[56,57] return[57,63] name[64,65] ([65,66] )[66,67] }[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,68]
      body[0]: IfStatement[16,36]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,36]
          argument: MemberExpression[28,35]
            object: Identifier[28,29] name="o"
            property: Identifier[30,35] name="value"
      body[1]: IfStatement[36,57]
        test: UnaryExpression[39,41] prefix operator="!"
          argument: Identifier[40,41] name="b"
        consequent: ReturnStatement[42,57]
          argument: MemberExpression[49,56]
            object: Identifier[49,50] name="o"
            property: Identifier[51,56] name="value"
      body[2]: ReturnStatement[57,67]
        argument: CallExpression[64,67]
          callee: Identifier[64,65] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return o.value;
  if (!b) return o.value;
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return o.value;if(!b)return o.value;return g()}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return o.value;if(!b)return o.value;return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b){return a?o.value:b?g():o.value}
```
