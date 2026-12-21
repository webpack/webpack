## tokenizes: tokens

```
{[0,1] var[2,5] name[6,10] =[11,12] string[13,20|14,19]="name1" ;[20,21] const[22,27] name[28,31] =[32,33] {[34,35] name[36,39] :[39,40] num[41,42] }[43,44] ;[44,45] name[46,50] =[51,52] string[53,60|54,59]="name2" ;[60,61] for[62,65] ([66,67] name[67,70] name[71,75] in[76,78] name[79,82] )[82,83] {[84,85] name[86,93] .[93,94] name[94,97] ([97,98] name[98,102] )[102,103] ;[103,104] }[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,123] )[123,124] ;[124,125] }[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: BlockStatement[0,127]
    body[0]: VariableDeclaration[2,21] kind="var"
      declarations: VariableDeclarator[6,20]
        id: Identifier[6,10] name="name"
        init: Literal[13,20] value="name1" raw="'name1'"
    body[1]: VariableDeclaration[22,45] kind="const"
      declarations: VariableDeclarator[28,44]
        id: Identifier[28,31] name="foo"
        init: ObjectExpression[34,44]
          properties: Property[36,42] kind="init"
            key: Identifier[36,39] name="foo"
            value: Literal[41,42] value=1 raw="1"
    body[2]: ExpressionStatement[46,61]
      expression: AssignmentExpression[46,60] operator="="
        left: Identifier[46,50] name="name"
        right: Literal[53,60] value="name2" raw="'name2'"
    body[3]: ForInStatement[62,106]
      left: VariableDeclaration[67,75] kind="let"
        declarations: VariableDeclarator[71,75]
          id: Identifier[71,75] name="name"
      right: Identifier[79,82] name="foo"
      body: BlockStatement[84,106]
        body: ExpressionStatement[86,104]
          expression: CallExpression[86,103]
            callee: MemberExpression[86,97]
              object: Identifier[86,93] name="console"
              property: Identifier[94,97] name="log"
            arguments: Identifier[98,102] name="name"
    body[4]: ExpressionStatement[107,125]
      expression: CallExpression[107,124]
        callee: MemberExpression[107,118]
          object: Identifier[107,114] name="console"
          property: Identifier[115,118] name="log"
        arguments: Identifier[119,123] name="name"
```

## prints {"mode":"beautify"}: code

```
{
  var name = "name1";
  const foo = { foo: 1 };
  name = "name2";
  for (let name in foo) {
    console.log(name);
  }
  console.log(name);
}
```

## prints {"mode":"minify"}: code

```
{var name="name1";const foo={foo:1};name="name2";for(let name in foo){console.log(name)}console.log(name)}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
{var name=`name1`;let e={foo:1};name=`name2`;for(let o in e)console.log(o);console.log(name)}
```

## prints {"mode":"copy"}: code

```
{ var name = 'name1'; const foo = { foo: 1 }; name = 'name2'; for (let name in foo) { console.log(name); } console.log(name); }
```
