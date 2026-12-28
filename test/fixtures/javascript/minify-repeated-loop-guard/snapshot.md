## tokenizes: tokens

```
if[0,2] ([3,4] name[4,7] )[7,8] {[9,10] if[12,14] ([15,16] name[16,19] )[19,20] name[21,24] ([24,25] )[25,26] ;[26,27] }[28,29] else[30,34] {[35,36] name[38,43] ([43,44] )[44,45] ;[45,46] }[47,48] if[49,51] ([52,53] name[53,56] )[56,57] {[58,59] for[61,64] ([65,66] var[66,69] name[70,71] =[72,73] num[74,75] ;[75,76] name[77,78] </>/<=/>=[79,80] num[81,82] ;[82,83] ++/--[84,86] name[86,87] )[87,88] {[89,90] if[93,95] ([96,97] name[97,100] )[100,101] name[102,105] ([105,106] )[106,107] ;[107,108] }[110,111] }[112,113] else[114,118] {[119,120] name[122,127] ([127,128] )[128,129] ;[129,130] }[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: IfStatement[0,48]
    test: Identifier[4,7] name="foo"
    consequent: BlockStatement[9,29]
      body: IfStatement[12,27]
        test: Identifier[16,19] name="bar"
        consequent: ExpressionStatement[21,27]
          expression: CallExpression[21,26]
            callee: Identifier[21,24] name="baz"
    alternate: BlockStatement[35,48]
      body: ExpressionStatement[38,46]
        expression: CallExpression[38,45]
          callee: Identifier[38,43] name="stuff"
  body[1]: IfStatement[49,132]
    test: Identifier[53,56] name="foo"
    consequent: BlockStatement[58,113]
      body: ForStatement[61,111]
        init: VariableDeclaration[66,75] kind="var"
          declarations: VariableDeclarator[70,75]
            id: Identifier[70,71] name="i"
            init: Literal[74,75] value=0 raw="0"
        test: BinaryExpression[77,82] operator="<"
          left: Identifier[77,78] name="i"
          right: Literal[81,82] value=5 raw="5"
        update: UpdateExpression[84,87] prefix operator="++"
          argument: Identifier[86,87] name="i"
        body: BlockStatement[89,111]
          body: IfStatement[93,108]
            test: Identifier[97,100] name="bar"
            consequent: ExpressionStatement[102,108]
              expression: CallExpression[102,107]
                callee: Identifier[102,105] name="baz"
    alternate: BlockStatement[119,132]
      body: ExpressionStatement[122,130]
        expression: CallExpression[122,129]
          callee: Identifier[122,127] name="stuff"
```

## prints {"mode":"beautify"}: code

```
if (foo) {
  if (bar) baz();
} else {
  stuff();
}
if (foo) {
  for (var i = 0; i < 5; ++i) {
    if (bar) baz();
  }
} else {
  stuff();
}
```

## prints {"mode":"minify"}: code

```
if(foo){if(bar)baz()}else{stuff()}if(foo){for(var i=0;i<5;++i){if(bar)baz()}}else{stuff()}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
if(foo)bar&&baz();else stuff();if(foo)for(var i=0;i<5;++i)bar&&baz();else stuff();
```

## prints {"mode":"copy"}: code

```
if (foo) {
	if (bar) baz();
} else {
	stuff();
}
if (foo) {
	for (var i = 0; i < 5; ++i) {
		if (bar) baz();
	}
} else {
	stuff();
}

```
