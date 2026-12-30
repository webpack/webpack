## tokenizes: tokens

```
comment[0,65|2,65|0,2]// if[66,68] ([69,70] name[70,71] )[71,72] switch[74,80] ([81,82] ([82,83] name[83,84] ([84,85] )[85,86] ,[86,87] name[88,89] )[89,90] )[90,91] {[92,93] case[96,100] name[101,102] ([102,103] )[103,104] :[104,105] name[109,112] ([112,113] )[113,114] ;[114,115] }[117,118] if[119,121] ([122,123] name[123,124] )[124,125] if[127,129] ([130,131] name[131,132] )[132,133] switch[136,142] ([143,144] ([144,145] name[145,146] ([146,147] )[147,148] ,[148,149] name[150,151] )[151,152] )[152,153] {[154,155] case[159,163] name[164,165] ([165,166] )[166,167] :[167,168] name[173,176] ([176,177] )[177,178] ;[178,179] }[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: IfStatement[66,118]
    test: Identifier[70,71] name="a"
    consequent: SwitchStatement[74,118]
      discriminant: SequenceExpression[83,89]
        expressions[0]: CallExpression[83,86]
          callee: Identifier[83,84] name="b"
        expressions[1]: Identifier[88,89] name="c"
      cases: SwitchCase[96,115]
        test: CallExpression[101,104]
          callee: Identifier[101,102] name="d"
        consequent: ExpressionStatement[109,115]
          expression: CallExpression[109,114]
            callee: Identifier[109,112] name="run"
  body[1]: IfStatement[119,183]
    test: Identifier[123,124] name="a"
    consequent: IfStatement[127,183]
      test: Identifier[131,132] name="e"
      consequent: SwitchStatement[136,183]
        discriminant: SequenceExpression[145,151]
          expressions[0]: CallExpression[145,148]
            callee: Identifier[145,146] name="b"
          expressions[1]: Identifier[150,151] name="c"
        cases: SwitchCase[159,179]
          test: CallExpression[164,167]
            callee: Identifier[164,165] name="d"
          consequent: ExpressionStatement[173,179]
            expression: CallExpression[173,178]
              callee: Identifier[173,176] name="run"
```

## prints {"mode":"beautify"}: code

```
if (a) switch (b(), c) {
  case d():
    run();
}
if (a) if (e) switch (b(), c) {
  case d():
    run();
}
```

## prints {"mode":"minify"}: code

```
if(a)switch(b(),c){case d():run()}if(a)if(e)switch(b(),c){case d():run()}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
a&&(b(),c===d()&&run());if(a&&e)b(),c===d()&&run();
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
a&&(b(),c===d()&&run());if(a&&e)b(),c===d()&&run();
```

## prints {"mode":"copy"}: code

```
// What a `switch` tests runs only where the `if` around it does.
if (a)
	switch ((b(), c)) {
		case d():
			run();
	}
if (a)
	if (e)
		switch ((b(), c)) {
			case d():
				run();
		}

```
