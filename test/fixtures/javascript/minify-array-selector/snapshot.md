## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,18] :[18,19] name[20,25] =>[26,28] name[29,34] [[34,35] num[35,36] ][36,37] }[38,39] ;[39,40] var[41,44] name[45,51] =[52,53] name[54,59] ;[59,60] name[61,68] .[68,69] name[69,72] ([72,73] name[73,79] .[79,80] name[80,84] ([84,85] [[85,86] num[86,87] ,[87,88] num[89,90] ][90,91] )[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,9] name="tools"
      init: ObjectExpression[12,39]
        properties: Property[14,37] kind="init"
          key: Identifier[14,18] name="pick"
          value: ArrowFunctionExpression[20,37] expression
            params: Identifier[20,25] name="items"
            body: MemberExpression[29,37] computed
              object: Identifier[29,34] name="items"
              property: Literal[35,36] value=1 raw="1"
  body[1]: VariableDeclaration[41,60] kind="var"
    declarations: VariableDeclarator[45,59]
      id: Identifier[45,51] name="select"
      init: Identifier[54,59] name="tools"
  body[2]: ExpressionStatement[61,94]
    expression: CallExpression[61,93]
      callee: MemberExpression[61,72]
        object: Identifier[61,68] name="console"
        property: Identifier[69,72] name="log"
      arguments: CallExpression[73,92]
        callee: MemberExpression[73,84]
          object: Identifier[73,79] name="select"
          property: Identifier[80,84] name="pick"
        arguments: ArrayExpression[85,91]
          elements[0]: Literal[86,87] value=4 raw="4"
          elements[1]: Literal[89,90] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
var tools = { pick: (items) => items[1] };
var select = tools;
console.log(select.pick([4, 7]));
```

## prints {"mode":"minify"}: code

```
var tools={pick:items=>items[1]};var select=tools;console.log(select.pick([4,7]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
console.log(7);
```

## prints {"mode":"copy"}: code

```
var tools = { pick: items => items[1] };
var select = tools;
console.log(select.pick([4, 7]));

```
