## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] name[16,17] :[17,18] num[19,20] }[21,22] ;[22,23] name[24,27] name[28,29] =[30,31] string[32,35|33,34]="b" ;[35,36] name[37,44] .[44,45] name[45,48] ([48,49] name[49,50] .[50,51] name[51,52] ,[52,53] name[54,55] .[55,56] name[56,57] )[57,58] ;[58,59] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] [[73,74] name[74,75] ][75,76] ,[76,77] name[78,79] [[79,80] num[80,81] ][81,82] )[82,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="let"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,22]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,20] kind="init"
          key: Identifier[16,17] name="b"
          value: Literal[19,20] value=2 raw="2"
  body[1]: VariableDeclaration[24,36] kind="let"
    declarations: VariableDeclarator[28,35]
      id: Identifier[28,29] name="k"
      init: Literal[32,35] value="b" raw="\"b\""
  body[2]: ExpressionStatement[37,59]
    expression: CallExpression[37,58]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments[0]: MemberExpression[49,52]
        object: Identifier[49,50] name="o"
        property: Identifier[51,52] name="a"
      arguments[1]: MemberExpression[54,57]
        object: Identifier[54,55] name="o"
        property: Identifier[56,57] name="c"
  body[3]: ExpressionStatement[60,84]
    expression: CallExpression[60,83]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments[0]: MemberExpression[72,76] computed
        object: Identifier[72,73] name="o"
        property: Identifier[74,75] name="k"
      arguments[1]: MemberExpression[78,82] computed
        object: Identifier[78,79] name="o"
        property: Literal[80,81] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let o = { a: 1, b: 2 };
let k = "b";
console.log(o.a, o.c);
console.log(o[k], o[0]);
```

## prints {"mode":"minify"}: code

```
let o={a:1,b:2};let k="b";console.log(o.a,o.c);console.log(o[k],o[0]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
let o={a:1,b:2};console.log(o.a,o.c),console.log(o.b,o[0]);
```

## prints {"mode":"copy"}: code

```
let o = { a: 1, b: 2 };
let k = "b";
console.log(o.a, o.c);
console.log(o[k], o[0]);

```
