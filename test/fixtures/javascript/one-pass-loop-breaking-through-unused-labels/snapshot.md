## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] name[14,15] :[15,16] while[17,22] ([23,24] num[24,25] )[25,26] {[27,28] name[30,31] :[31,32] {[33,34] break[37,42] name[43,44] ;[44,45] }[47,48] }[49,50] name[51,52] :[52,53] for[54,57] ([58,59] ;[59,60] ;[60,61] )[61,62] {[63,64] name[66,67] :[67,68] {[69,70] break[73,78] name[79,80] ;[80,81] }[83,84] name[86,89] .[89,90] name[90,94] ([94,95] string[95,102|96,101]="after" )[102,103] ;[103,104] break[106,111] ;[111,112] }[113,114] name[115,122] .[122,123] name[123,126] ([126,127] name[127,130] .[130,131] name[131,135] ([135,136] )[136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: LabeledStatement[14,50]
    label: Identifier[14,15] name="a"
    body: WhileStatement[17,50]
      test: Literal[24,25] value=1 raw="1"
      body: BlockStatement[27,50]
        body: LabeledStatement[30,48]
          label: Identifier[30,31] name="b"
          body: BlockStatement[33,48]
            body: BreakStatement[37,45]
              label: Identifier[43,44] name="a"
  body[2]: LabeledStatement[51,114]
    label: Identifier[51,52] name="c"
    body: ForStatement[54,114]
      body: BlockStatement[63,114]
        body[0]: LabeledStatement[66,84]
          label: Identifier[66,67] name="d"
          body: BlockStatement[69,84]
            body: BreakStatement[73,81]
              label: Identifier[79,80] name="d"
        body[1]: ExpressionStatement[86,104]
          expression: CallExpression[86,103]
            callee: MemberExpression[86,94]
              object: Identifier[86,89] name="log"
              property: Identifier[90,94] name="push"
            arguments: Literal[95,102] value="after" raw="\"after\""
        body[2]: BreakStatement[106,112]
  body[3]: ExpressionStatement[115,139]
    expression: CallExpression[115,138]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: CallExpression[127,137]
        callee: MemberExpression[127,135]
          object: Identifier[127,130] name="log"
          property: Identifier[131,135] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
a: while (1) {
  b: {
    break a;
  }
}
c: for (;;) {
  d: {
    break d;
  }
  log.push("after");
  break;
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];a:while(1){b:{break a}}c:for(;;){d:{break d}log.push("after");break}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var log=[];;){log.push("after");break}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
for(var log=[];;){log.push("after");break}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
a: while (1) {
	b: {
		break a;
	}
}
c: for (;;) {
	d: {
		break d;
	}
	log.push("after");
	break;
}
console.log(log.join());

```
