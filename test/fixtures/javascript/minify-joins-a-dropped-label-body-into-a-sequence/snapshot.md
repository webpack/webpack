## tokenizes: tokens

```
name[0,9] :[9,10] name[11,18] .[18,19] name[19,22] ([22,23] string[23,34|24,33]="statement" )[34,35] ;[35,36] name[37,44] .[44,45] name[45,48] ([48,49] string[49,68|50,67]="after a statement" )[68,69] ;[69,70] name[71,76] :[76,77] {[78,79] name[81,88] .[88,89] name[89,92] ([92,93] string[93,100|94,99]="block" )[100,101] ;[101,102] }[103,104] name[105,112] .[112,113] name[113,116] ([116,117] string[117,132|118,131]="after a block" )[132,133] ;[133,134] name[135,141] :[141,142] {[143,144] name[146,153] .[153,154] name[154,157] ([157,158] string[158,166|159,165]="joined" )[166,167] ;[167,168] name[170,177] .[177,178] name[178,181] ([181,182] string[182,189|183,188]="block" )[189,190] ;[190,191] }[192,193] name[194,201] .[201,202] name[202,205] ([205,206] string[206,228|207,227]="after a joined block" )[228,229] ;[229,230] name[231,237] :[237,238] {[239,240] name[242,249] .[249,250] name[250,253] ([253,254] string[254,262|255,261]="broken" )[262,263] ;[263,264] break[266,271] name[272,278] ;[278,279] }[280,281] name[282,289] .[289,290] name[290,293] ([293,294] string[294,316|295,315]="after a broken block" )[316,317] ;[317,318] name[319,324] :[324,325] name[326,331] :[331,332] name[333,340] .[340,341] name[341,344] ([344,345] string[345,353|346,352]="nested" )[353,354] ;[354,355] name[356,363] .[363,364] name[364,367] ([367,368] string[368,389|369,388]="after nested labels" )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: LabeledStatement[0,36]
    label: Identifier[0,9] name="statement"
    body: ExpressionStatement[11,36]
      expression: CallExpression[11,35]
        callee: MemberExpression[11,22]
          object: Identifier[11,18] name="console"
          property: Identifier[19,22] name="log"
        arguments: Literal[23,34] value="statement" raw="\"statement\""
  body[1]: ExpressionStatement[37,70]
    expression: CallExpression[37,69]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments: Literal[49,68] value="after a statement" raw="\"after a statement\""
  body[2]: LabeledStatement[71,104]
    label: Identifier[71,76] name="block"
    body: BlockStatement[78,104]
      body: ExpressionStatement[81,102]
        expression: CallExpression[81,101]
          callee: MemberExpression[81,92]
            object: Identifier[81,88] name="console"
            property: Identifier[89,92] name="log"
          arguments: Literal[93,100] value="block" raw="\"block\""
  body[3]: ExpressionStatement[105,134]
    expression: CallExpression[105,133]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments: Literal[117,132] value="after a block" raw="\"after a block\""
  body[4]: LabeledStatement[135,193]
    label: Identifier[135,141] name="joined"
    body: BlockStatement[143,193]
      body[0]: ExpressionStatement[146,168]
        expression: CallExpression[146,167]
          callee: MemberExpression[146,157]
            object: Identifier[146,153] name="console"
            property: Identifier[154,157] name="log"
          arguments: Literal[158,166] value="joined" raw="\"joined\""
      body[1]: ExpressionStatement[170,191]
        expression: CallExpression[170,190]
          callee: MemberExpression[170,181]
            object: Identifier[170,177] name="console"
            property: Identifier[178,181] name="log"
          arguments: Literal[182,189] value="block" raw="\"block\""
  body[5]: ExpressionStatement[194,230]
    expression: CallExpression[194,229]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments: Literal[206,228] value="after a joined block" raw="\"after a joined block\""
  body[6]: LabeledStatement[231,281]
    label: Identifier[231,237] name="broken"
    body: BlockStatement[239,281]
      body[0]: ExpressionStatement[242,264]
        expression: CallExpression[242,263]
          callee: MemberExpression[242,253]
            object: Identifier[242,249] name="console"
            property: Identifier[250,253] name="log"
          arguments: Literal[254,262] value="broken" raw="\"broken\""
      body[1]: BreakStatement[266,279]
        label: Identifier[272,278] name="broken"
  body[7]: ExpressionStatement[282,318]
    expression: CallExpression[282,317]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments: Literal[294,316] value="after a broken block" raw="\"after a broken block\""
  body[8]: LabeledStatement[319,355]
    label: Identifier[319,324] name="outer"
    body: LabeledStatement[326,355]
      label: Identifier[326,331] name="inner"
      body: ExpressionStatement[333,355]
        expression: CallExpression[333,354]
          callee: MemberExpression[333,344]
            object: Identifier[333,340] name="console"
            property: Identifier[341,344] name="log"
          arguments: Literal[345,353] value="nested" raw="\"nested\""
  body[9]: ExpressionStatement[356,391]
    expression: CallExpression[356,390]
      callee: MemberExpression[356,367]
        object: Identifier[356,363] name="console"
        property: Identifier[364,367] name="log"
      arguments: Literal[368,389] value="after nested labels" raw="\"after nested labels\""
```

## prints {"mode":"beautify"}: code

```
statement: console.log("statement");
console.log("after a statement");
block: {
  console.log("block");
}
console.log("after a block");
joined: {
  console.log("joined");
  console.log("block");
}
console.log("after a joined block");
broken: {
  console.log("broken");
  break broken;
}
console.log("after a broken block");
outer: inner: console.log("nested");
console.log("after nested labels");
```

## prints {"mode":"minify"}: code

```
statement:console.log("statement");console.log("after a statement");block:{console.log("block")}console.log("after a block");joined:{console.log("joined");console.log("block")}console.log("after a joined block");broken:{console.log("broken");break broken}console.log("after a broken block");outer:inner:console.log("nested");console.log("after nested labels");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("statement"),console.log("after a statement"),console.log("block"),console.log("after a block"),console.log("joined"),console.log("block"),console.log("after a joined block"),console.log("broken"),console.log("after a broken block"),console.log("nested"),console.log("after nested labels");
```

## prints {"mode":"copy"}: code

```
statement: console.log("statement");
console.log("after a statement");
block: {
	console.log("block");
}
console.log("after a block");
joined: {
	console.log("joined");
	console.log("block");
}
console.log("after a joined block");
broken: {
	console.log("broken");
	break broken;
}
console.log("after a broken block");
outer: inner: console.log("nested");
console.log("after nested labels");

```
