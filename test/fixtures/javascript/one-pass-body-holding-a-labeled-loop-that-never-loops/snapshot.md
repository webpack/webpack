## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,24] ([24,25] )[25,26] {[27,28] name[30,31] ++/--[31,33] ;[33,34] return[36,42] num[43,44] ;[44,45] }[46,47] for[48,51] ([52,53] var[53,56] name[57,58] in[59,61] {[62,63] }[63,64] )[64,65] {[66,67] name[69,70] :[70,71] for[72,75] ([76,77] var[77,80] name[81,82] =[83,84] num[85,86] ;[86,87] name[88,92] ([92,93] )[93,94] ,[94,95] num[96,97] ;[97,98] )[99,100] ;[100,101] }[102,103] name[104,111] .[111,112] name[112,115] ([115,116] name[116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,47]
    id: Identifier[20,24] name="bump"
    body: BlockStatement[27,47]
      body[0]: ExpressionStatement[30,34]
        expression: UpdateExpression[30,33] operator="++"
          argument: Identifier[30,31] name="c"
      body[1]: ReturnStatement[36,45]
        argument: Literal[43,44] value=0 raw="0"
  body[2]: ForInStatement[48,103]
    left: VariableDeclaration[53,58] kind="var"
      declarations: VariableDeclarator[57,58]
        id: Identifier[57,58] name="k"
    right: ObjectExpression[62,64]
    body: BlockStatement[66,103]
      body: LabeledStatement[69,101]
        label: Identifier[69,70] name="L"
        body: ForStatement[72,101]
          init: VariableDeclaration[77,86] kind="var"
            declarations: VariableDeclarator[81,86]
              id: Identifier[81,82] name="b"
              init: Literal[85,86] value=5 raw="5"
          test: SequenceExpression[88,97]
            expressions[0]: CallExpression[88,94]
              callee: Identifier[88,92] name="bump"
            expressions[1]: Literal[96,97] value=0 raw="0"
          body: EmptyStatement[100,101]
  body[3]: ExpressionStatement[104,119]
    expression: CallExpression[104,118]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments: Identifier[116,117] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function bump() {
  c++;
  return 0;
}
for (var k in {}) {
  L: for (var b = 5; bump(), 0;) ;
}
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=0;function bump(){c++;return 0}for(var k in{}){L:for(var b=5;bump(),0;);}console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0;function bump(){return c++,0}for(var k in{}){var b=5;bump()}console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
function bump() {
	c++;
	return 0;
}
for (var k in {}) {
	L: for (var b = 5; bump(), 0; );
}
console.log(c);

```
