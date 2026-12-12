## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ,[12,13] name[15,16] =[17,18] string[19,22|20,21]="k" ,[22,23] name[25,26] =[27,28] num[29,30] ,[30,31] name[33,34] =[35,36] num[37,38] ;[38,39] name[40,43] [[43,44] ([44,45] num[45,46] ,[46,47] num[48,49] )[49,50] ][50,51] =[52,53] num[54,55] ;[55,56] var[57,60] name[61,62] =[63,64] name[65,66] ?[67,68] ([69,70] num[70,71] ,[71,72] num[73,74] )[74,75] :[76,77] ([78,79] num[79,80] ,[80,81] name[82,83] )[83,84] ,[84,85] name[87,88] =[89,90] name[91,94] [[94,95] ([95,96] num[96,97] ,[97,98] name[99,100] )[100,101] ][101,102] ,[102,103] name[105,106] =[107,108] {[109,110] [[111,112] ([112,113] num[113,114] ,[114,115] num[116,117] )[117,118] ][118,119] :[119,120] num[121,122] }[123,124] ;[124,125] export[126,132] default[133,140] ([141,142] num[142,143] ,[143,144] num[145,146] )[146,147] ;[147,148] name[149,156] .[156,157] name[157,160] ([160,161] name[161,164] [[164,165] num[165,166] ][166,167] ,[167,168] name[169,170] ,[170,171] name[172,173] ,[173,174] name[175,176] [[176,177] num[177,178] ][178,179] )[179,180] ;[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,7] name="foo"
      init: ObjectExpression[10,12]
    declarations[1]: VariableDeclarator[15,22]
      id: Identifier[15,16] name="c"
      init: Literal[19,22] value="k" raw="\"k\""
    declarations[2]: VariableDeclarator[25,30]
      id: Identifier[25,26] name="a"
      init: Literal[29,30] value=1 raw="1"
    declarations[3]: VariableDeclarator[33,38]
      id: Identifier[33,34] name="b"
      init: Literal[37,38] value=2 raw="2"
  body[1]: ExpressionStatement[40,56]
    expression: AssignmentExpression[40,55] operator="="
      left: MemberExpression[40,51] computed
        object: Identifier[40,43] name="foo"
        property: SequenceExpression[45,49]
          expressions[0]: Literal[45,46] value=1 raw="1"
          expressions[1]: Literal[48,49] value=2 raw="2"
      right: Literal[54,55] value=3 raw="3"
  body[2]: VariableDeclaration[57,125] kind="var"
    declarations[0]: VariableDeclarator[61,84]
      id: Identifier[61,62] name="x"
      init: ConditionalExpression[65,84]
        test: Identifier[65,66] name="a"
        consequent: SequenceExpression[70,74]
          expressions[0]: Literal[70,71] value=1 raw="1"
          expressions[1]: Literal[73,74] value=2 raw="2"
        alternate: SequenceExpression[79,83]
          expressions[0]: Literal[79,80] value=3 raw="3"
          expressions[1]: Identifier[82,83] name="b"
    declarations[1]: VariableDeclarator[87,102]
      id: Identifier[87,88] name="y"
      init: MemberExpression[91,102] computed
        object: Identifier[91,94] name="foo"
        property: SequenceExpression[96,100]
          expressions[0]: Literal[96,97] value=1 raw="1"
          expressions[1]: Identifier[99,100] name="c"
    declarations[2]: VariableDeclarator[105,124]
      id: Identifier[105,106] name="z"
      init: ObjectExpression[109,124]
        properties: Property[111,122] computed kind="init"
          key: SequenceExpression[113,117]
            expressions[0]: Literal[113,114] value=1 raw="1"
            expressions[1]: Literal[116,117] value=2 raw="2"
          value: Literal[121,122] value=3 raw="3"
  body[3]: ExportDefaultDeclaration[126,148]
    declaration: SequenceExpression[142,146]
      expressions[0]: Literal[142,143] value=1 raw="1"
      expressions[1]: Literal[145,146] value=2 raw="2"
  body[4]: ExpressionStatement[149,181]
    expression: CallExpression[149,180]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments[0]: MemberExpression[161,167] computed
        object: Identifier[161,164] name="foo"
        property: Literal[165,166] value=2 raw="2"
      arguments[1]: Identifier[169,170] name="x"
      arguments[2]: Identifier[172,173] name="y"
      arguments[3]: MemberExpression[175,179] computed
        object: Identifier[175,176] name="z"
        property: Literal[177,178] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var foo = {}, c = "k", a = 1, b = 2;
foo[1, 2] = 3;
var x = a ? (1, 2) : (3, b), y = foo[1, c], z = { [(1, 2)]: 3 };
export default (1, 2);
console.log(foo[2], x, y, z[2]);
```

## prints {"mode":"minify"}: code

```
var foo={},c="k",a=1,b=2;foo[1,2]=3;var x=a?(1,2):(3,b),y=foo[1,c],z={[(1,2)]:3};export default(1,2);console.log(foo[2],x,y,z[2]);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false,"module":true}: code

```
var foo={};foo[2]=3;var y=foo.k,z={2:3};export default 2;console.log(foo[2],2,y,z[2]);
```

## prints {"mode":"copy"}: code

```
var foo = {},
	c = "k",
	a = 1,
	b = 2;
foo[(1, 2)] = 3;
var x = a ? (1, 2) : (3, b),
	y = foo[(1, c)],
	z = { [(1, 2)]: 3 };
export default (1, 2);
console.log(foo[2], x, y, z[2]);

```
