## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ?[23,24] name[24,25] :[25,26] num[26,27] ;[27,28] return[28,34] {[34,35] name[35,36] :[36,37] name[37,38] }[38,39] .[39,40] name[40,41] *[41,42] num[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,44]
      body[0]: VariableDeclaration[16,28] kind="var"
        declarations: VariableDeclarator[20,27]
          id: Identifier[20,21] name="r"
          init: ConditionalExpression[22,27]
            test: Identifier[22,23] name="a"
            consequent: Identifier[24,25] name="b"
            alternate: Literal[26,27] value=1 raw="1"
      body[1]: ReturnStatement[28,43]
        argument: BinaryExpression[34,43] operator="*"
          left: MemberExpression[34,41]
            object: ObjectExpression[34,39]
              properties: Property[35,38] kind="init"
                key: Identifier[35,36] name="k"
                value: Identifier[37,38] name="r"
            property: Identifier[40,41] name="k"
          right: Literal[42,43] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a ? b : 1;
  return { k: r }.k * 2;
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a?b:1;return{k:r}.k*2}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a?b:1;return{k:r}.k*2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return{k:a?b:1}.k*2}
```
