## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,24] ([24,25] )[25,26] {[27,28] name[30,31] ++/--[31,33] ;[33,34] return[36,42] num[43,44] ;[44,45] }[46,47] if[48,50] ([51,52] name[52,53] ([53,54] )[54,55] )[55,56] {[57,58] var[60,63] name[64,65] =[66,67] num[68,69] ;[69,70] for[72,75] ([76,77] ;[77,78] name[79,83] ([83,84] )[84,85] ,[85,86] num[87,88] ;[88,89] )[90,91] ;[91,92] }[93,94] name[95,96] ([96,97] name[97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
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
  body[2]: IfStatement[48,94]
    test: CallExpression[52,55]
      callee: Identifier[52,53] name="t"
    consequent: BlockStatement[57,94]
      body[0]: VariableDeclaration[60,70] kind="var"
        declarations: VariableDeclarator[64,69]
          id: Identifier[64,65] name="b"
          init: Literal[68,69] value=5 raw="5"
      body[1]: ForStatement[72,92]
        test: SequenceExpression[79,88]
          expressions[0]: CallExpression[79,85]
            callee: Identifier[79,83] name="bump"
          expressions[1]: Literal[87,88] value=0 raw="0"
        body: EmptyStatement[91,92]
  body[3]: ExpressionStatement[95,100]
    expression: CallExpression[95,99]
      callee: Identifier[95,96] name="k"
      arguments: Identifier[97,98] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function bump() {
  c++;
  return 0;
}
if (t()) {
  var b = 5;
  for (;bump(), 0;) ;
}
k(c);
```

## prints {"mode":"minify"}: code

```
var c=0;function bump(){c++;return 0}if(t()){var b=5;for(;bump(),0;);}k(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
function bump() {
	c++;
	return 0;
}
if (t()) {
	var b = 5;
	for (; bump(), 0; );
}
k(c);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
var r=0;if(t())r++;k(r);
```
