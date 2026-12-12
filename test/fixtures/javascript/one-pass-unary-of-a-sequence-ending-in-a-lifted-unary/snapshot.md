## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] !/~[30,31] ([31,32] num[32,33] ,[33,34] +/-[35,36] ([36,37] ([37,38] name[38,39] =[40,41] num[42,43] )[43,44] ,[44,45] num[46,47] )[47,48] )[48,49] ;[49,50] switch[52,58] ([59,60] !/~[60,61] ([61,62] num[62,63] ,[63,64] +/-[65,66] ([66,67] ([67,68] name[68,69] _=[70,72] num[73,74] )[74,75] ,[75,76] name[77,78] )[78,79] )[79,80] )[80,81] {[82,83] }[85,86] return[88,94] name[95,96] ;[96,97] }[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,115] ([115,116] num[116,117] )[117,118] ,[118,119] name[120,123] ([123,124] num[124,125] )[125,126] )[126,127] ;[127,128] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,99]
    id: Identifier[20,23] name="run"
    params: Identifier[24,25] name="y"
    body: BlockStatement[27,99]
      body[0]: ExpressionStatement[30,50]
        expression: UnaryExpression[30,49] prefix operator="~"
          argument: SequenceExpression[32,48]
            expressions[0]: Literal[32,33] value=0 raw="0"
            expressions[1]: UnaryExpression[35,48] prefix operator="+"
              argument: SequenceExpression[37,47]
                expressions[0]: AssignmentExpression[38,43] operator="="
                  left: Identifier[38,39] name="c"
                  right: Literal[42,43] value=0 raw="0"
                expressions[1]: Literal[46,47] value=0 raw="0"
      body[1]: SwitchStatement[52,86]
        discriminant: UnaryExpression[60,80] prefix operator="~"
          argument: SequenceExpression[62,79]
            expressions[0]: Literal[62,63] value=0 raw="0"
            expressions[1]: UnaryExpression[65,79] prefix operator="+"
              argument: SequenceExpression[67,78]
                expressions[0]: AssignmentExpression[68,74] operator="+="
                  left: Identifier[68,69] name="c"
                  right: Literal[73,74] value=2 raw="2"
                expressions[1]: Identifier[77,78] name="y"
      body[2]: ReturnStatement[88,97]
        argument: Identifier[95,96] name="c"
  body[2]: ExpressionStatement[100,128]
    expression: CallExpression[100,127]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments[0]: CallExpression[112,118]
        callee: Identifier[112,115] name="run"
        arguments: Literal[116,117] value=1 raw="1"
      arguments[1]: CallExpression[120,126]
        callee: Identifier[120,123] name="run"
        arguments: Literal[124,125] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var c = 1;
function run(y) {
  ~(0, +(c = 0, 0));
  switch (~(0, +(c += 2, y))) {}
  return c;
}
console.log(run(1), run(2));
```

## prints {"mode":"minify"}: code

```
var c=1;function run(y){~(0,+(c=0,0));switch(~(0,+(c+=2,y))){}return c}console.log(run(1),run(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=1;function run(y){return~+(c=0,0),~+(c+=2,y),c}console.log(run(1),run(2));
```

## prints {"mode":"copy"}: code

```
var c = 1;
function run(y) {
	~(0, +((c = 0), 0));
	switch (~(0, +((c += 2), y))) {
	}
	return c;
}
console.log(run(1), run(2));

```
