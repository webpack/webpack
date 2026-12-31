## tokenizes: tokens

```
comment[0,75|2,75|0,2]// switch[76,82] ([83,84] name[84,85] )[85,86] {[87,88] case[90,94] name[95,96] :[96,97] name[100,103] ([103,104] num[104,105] )[105,106] ;[106,107] default[109,116] :[116,117] try[120,123] {[124,125] name[129,132] ([132,133] num[133,134] )[134,135] ;[135,136] }[139,140] catch[141,146] ([147,148] name[148,151] )[151,152] {[153,154] name[158,161] ([161,162] num[162,163] )[163,164] ;[164,165] }[168,169] }[170,171] name[172,175] ([175,176] num[176,177] )[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: SwitchStatement[76,171]
    discriminant: Identifier[84,85] name="a"
    cases[0]: SwitchCase[90,107]
      test: Identifier[95,96] name="b"
      consequent: ExpressionStatement[100,107]
        expression: CallExpression[100,106]
          callee: Identifier[100,103] name="run"
          arguments: Literal[104,105] value=1 raw="1"
    cases[1]: SwitchCase[109,169]
      consequent: TryStatement[120,169]
        block: BlockStatement[124,140]
          body: ExpressionStatement[129,136]
            expression: CallExpression[129,135]
              callee: Identifier[129,132] name="run"
              arguments: Literal[133,134] value=2 raw="2"
        handler: CatchClause[141,169]
          param: Identifier[148,151] name="err"
          body: BlockStatement[153,169]
            body: ExpressionStatement[158,165]
              expression: CallExpression[158,164]
                callee: Identifier[158,161] name="run"
                arguments: Literal[162,163] value=3 raw="3"
  body[1]: ExpressionStatement[172,179]
    expression: CallExpression[172,178]
      callee: Identifier[172,175] name="run"
      arguments: Literal[176,177] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case b:
    run(1);
  default:
    try {
      run(2);
    } catch (err) {
      run(3);
    }
}
run(4);
```

## prints {"mode":"minify"}: code

```
switch(a){case b:run(1);default:try{run(2)}catch(err){run(3)}}run(4);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
a===b&&run(1);try{run(2)}catch(r){run(3)}run(4);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
a===b&&run(1);try{run(2)}catch(err){run(3)}run(4);
```

## prints {"mode":"copy"}: code

```
// What a `default` runs past the case is a statement, which joins nothing.
switch (a) {
	case b:
		run(1);
	default:
		try {
			run(2);
		} catch (err) {
			run(3);
		}
}
run(4);

```
