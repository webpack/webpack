## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] name[27,28] ([28,29] )[29,30] ,[30,31] name[31,32] :[32,33] num[33,34] }[34,35] )[35,36] .[36,37] name[37,38] +/-[38,39] num[39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,42]
      body: ReturnStatement[16,41]
        argument: ArrayExpression[22,41]
          elements: BinaryExpression[23,40] operator="+"
            left: MemberExpression[23,38]
              object: ObjectExpression[24,35]
                properties[0]: Property[25,30] kind="init"
                  key: Identifier[25,26] name="b"
                  value: CallExpression[27,30]
                    callee: Identifier[27,28] name="g"
                properties[1]: Property[31,34] kind="init"
                  key: Identifier[31,32] name="a"
                  value: Literal[33,34] value=1 raw="1"
              property: Identifier[37,38] name="a"
            right: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ b: g(), a: 1 }.a + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{b:g(),a:1}.a+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[{b:g(),a:1}.a+1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({b:g(),a:1}).a+1]}
```
