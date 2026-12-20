## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] string[16,19|17,18]="b" :[19,20] string[21,24|22,23]="x" ,[24,25] name[26,27] :[27,28] num[29,30] }[31,32] ;[32,33] name[34,41] .[41,42] name[42,45] ([45,46] name[46,47] .[47,48] name[48,49] ,[49,50] name[51,52] [[52,53] string[53,56|54,55]="b" ][56,57] )[57,58] ;[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="let"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,32]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,24] kind="init"
          key: Literal[16,19] value="b" raw="\"b\""
          value: Literal[21,24] value="x" raw="\"x\""
        properties[2]: Property[26,30] kind="init"
          key: Identifier[26,27] name="a"
          value: Literal[29,30] value=2 raw="2"
  body[1]: ExpressionStatement[34,59]
    expression: CallExpression[34,58]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments[0]: MemberExpression[46,49]
        object: Identifier[46,47] name="o"
        property: Identifier[48,49] name="a"
      arguments[1]: MemberExpression[51,57] computed
        object: Identifier[51,52] name="o"
        property: Literal[53,56] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
let o = { a: 1, b: "x", a: 2 };
console.log(o.a, o["b"]);
```

## prints {"mode":"minify"}: code

```
let o={a:1,b:"x",a:2};console.log(o.a,o["b"]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log(2,`x`);
```

## prints {"mode":"copy"}: code

```
let o = { a: 1, "b": "x", a: 2 };
console.log(o.a, o["b"]);

```
