## tokenizes: tokens

```
{[0,1] var[2,5] name[6,10] =[11,12] string[13,20|14,19]="name1" ;[20,21] const[22,27] name[28,31] =[32,33] {[34,35] name[36,39] :[39,40] num[41,42] }[43,44] ;[44,45] name[46,50] =[51,52] string[53,60|54,59]="name2" ;[60,61] for[62,65] ([66,67] const[67,72] name[73,77] in[78,80] name[81,84] )[84,85] {[86,87] name[88,95] .[95,96] name[96,99] ([99,100] name[100,104] )[104,105] ;[105,106] }[107,108] name[109,116] .[116,117] name[117,120] ([120,121] name[121,125] )[125,126] ;[126,127] }[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body: BlockStatement[0,129]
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
    body[3]: ForInStatement[62,108]
      left: VariableDeclaration[67,77] kind="const"
        declarations: VariableDeclarator[73,77]
          id: Identifier[73,77] name="name"
      right: Identifier[81,84] name="foo"
      body: BlockStatement[86,108]
        body: ExpressionStatement[88,106]
          expression: CallExpression[88,105]
            callee: MemberExpression[88,99]
              object: Identifier[88,95] name="console"
              property: Identifier[96,99] name="log"
            arguments: Identifier[100,104] name="name"
    body[4]: ExpressionStatement[109,127]
      expression: CallExpression[109,126]
        callee: MemberExpression[109,120]
          object: Identifier[109,116] name="console"
          property: Identifier[117,120] name="log"
        arguments: Identifier[121,125] name="name"
```

## prints {"mode":"beautify"}: code

```
{
  var name = "name1";
  const foo = { foo: 1 };
  name = "name2";
  for (const name in foo) {
    console.log(name);
  }
  console.log(name);
}
```

## prints {"mode":"minify"}: code

```
{var name="name1";const foo={foo:1};name="name2";for(const name in foo){console.log(name)}console.log(name)}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
{var name=`name1`;let e={foo:1};name=`name2`;for(let o in e)console.log(o);console.log(name)}
```

## prints {"mode":"copy"}: code

```
{ var name = 'name1'; const foo = { foo: 1 }; name = 'name2'; for (const name in foo) { console.log(name); } console.log(name); }
```
