## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] return[17,23] [[24,25] num[25,26] ][26,27] .[27,28] name[28,34] ([34,35] name[35,36] )[36,37] .[37,38] name[38,44] ([44,45] name[45,46] )[46,47] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="y"
    body: BlockStatement[16,48]
      body: ReturnStatement[17,47]
        argument: CallExpression[24,47]
          callee: MemberExpression[24,44]
            object: CallExpression[24,37]
              callee: MemberExpression[24,34]
                object: ArrayExpression[24,27]
                  elements: Literal[25,26] value=1 raw="1"
                property: Identifier[28,34] name="concat"
              arguments: Identifier[35,36] name="x"
            property: Identifier[38,44] name="concat"
          arguments: Identifier[45,46] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  return [1].concat(x).concat(y);
}
```

## prints {"mode":"minify"}: code

```
function f(x,y){return[1].concat(x).concat(y)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){return[1].concat(x).concat(y)}
```

## prints {"mode":"copy"}: code

```
function f(x, y){return [1].concat(x).concat(y)}

```
