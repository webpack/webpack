## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] name[24,28] :[28,29] for[30,33] ([34,35] var[35,38] name[39,44] =[45,46] num[47,48] ;[48,49] name[50,55] </>/<=/>=[56,57] num[58,59] ;[59,60] ++/--[61,63] name[63,68] )[68,69] {[70,71] if[74,76] ([77,78] name[78,83] </>/<=/>=[84,85] num[86,87] )[87,88] continue[89,97] name[98,102] ;[102,103] name[106,113] .[113,114] name[114,117] ([117,118] name[118,123] )[123,124] ;[124,125] }[127,128] }[129,130] name[131,140] ([140,141] )[141,142] ;[142,143] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: FunctionDeclaration[0,130]
    id: Identifier[9,18] name="skipSmall"
    body: BlockStatement[21,130]
      body: LabeledStatement[24,128]
        label: Identifier[24,28] name="rows"
        body: ForStatement[30,128]
          init: VariableDeclaration[35,48] kind="var"
            declarations: VariableDeclarator[39,48]
              id: Identifier[39,44] name="index"
              init: Literal[47,48] value=0 raw="0"
          test: BinaryExpression[50,59] operator="<"
            left: Identifier[50,55] name="index"
            right: Literal[58,59] value=5 raw="5"
          update: UpdateExpression[61,68] prefix operator="++"
            argument: Identifier[63,68] name="index"
          body: BlockStatement[70,128]
            body[0]: IfStatement[74,103]
              test: BinaryExpression[78,87] operator="<"
                left: Identifier[78,83] name="index"
                right: Literal[86,87] value=3 raw="3"
              consequent: ContinueStatement[89,103]
                label: Identifier[98,102] name="rows"
            body[1]: ExpressionStatement[106,125]
              expression: CallExpression[106,124]
                callee: MemberExpression[106,117]
                  object: Identifier[106,113] name="console"
                  property: Identifier[114,117] name="log"
                arguments: Identifier[118,123] name="index"
  body[1]: ExpressionStatement[131,143]
    expression: CallExpression[131,142]
      callee: Identifier[131,140] name="skipSmall"
```

## prints {"mode":"beautify"}: code

```
function skipSmall() {
  rows: for (var index = 0; index < 5; ++index) {
    if (index < 3) continue rows;
    console.log(index);
  }
}
skipSmall();
```

## prints {"mode":"minify"}: code

```
function skipSmall(){rows:for(var index=0;index<5;++index){if(index<3)continue rows;console.log(index)}}skipSmall();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function skipSmall(){for(var index=0;index<5;++index)index<3||console.log(index)}skipSmall();
```

## prints {"mode":"copy"}: code

```
function skipSmall() {
	rows: for (var index = 0; index < 5; ++index) {
		if (index < 3) continue rows;
		console.log(index);
	}
}
skipSmall();

```
