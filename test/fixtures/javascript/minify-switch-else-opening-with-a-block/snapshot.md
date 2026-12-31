## tokenizes: tokens

```
comment[0,59|2,59|0,2]// name[60,63] ([63,64] num[64,65] )[65,66] ;[66,67] switch[68,74] ([75,76] name[76,77] ([77,78] )[78,79] )[79,80] {[81,82] case[84,88] num[89,90] :[90,91] name[94,97] ([97,98] num[98,99] )[99,100] ;[100,101] break[104,109] ;[109,110] default[112,119] :[119,120] {[121,122] {[125,126] comment[130,141|132,139|130,132]/* }[144,145] name[148,151] ([151,152] num[152,153] )[153,154] ;[154,155] name[158,161] ([161,162] num[162,163] )[163,164] ;[164,165] }[167,168] }[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: ExpressionStatement[60,67]
    expression: CallExpression[60,66]
      callee: Identifier[60,63] name="run"
      arguments: Literal[64,65] value=1 raw="1"
  body[1]: SwitchStatement[68,170]
    discriminant: CallExpression[76,79]
      callee: Identifier[76,77] name="a"
    cases[0]: SwitchCase[84,110]
      test: Literal[89,90] value=1 raw="1"
      consequent[0]: ExpressionStatement[94,101]
        expression: CallExpression[94,100]
          callee: Identifier[94,97] name="run"
          arguments: Literal[98,99] value=5 raw="5"
      consequent[1]: BreakStatement[104,110]
    cases[1]: SwitchCase[112,168]
      consequent: BlockStatement[121,168]
        body[0]: BlockStatement[125,145]
        body[1]: ExpressionStatement[148,155]
          expression: CallExpression[148,154]
            callee: Identifier[148,151] name="run"
            arguments: Literal[152,153] value=6 raw="6"
        body[2]: ExpressionStatement[158,165]
          expression: CallExpression[158,164]
            callee: Identifier[158,161] name="run"
            arguments: Literal[162,163] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
run(1);
switch (a()) {
  case 1:
    run(5);
    break;
  default: {
    {}
    run(6);
    run(7);
  }
}
```

## prints {"mode":"minify"}: code

```
run(1);switch(a()){case 1:run(5);break;default:{{}run(6);run(7)}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"comments":"all"}}: code

```
// A case opening with a block of its own keeps its braces.
run(1);if(a()===1)run(5);else{{
/* empty */}run(6),run(7)}
```

## prints {"mode":"copy"}: code

```
// A case opening with a block of its own keeps its braces.
run(1);
switch (a()) {
	case 1:
		run(5);
		break;
	default: {
		{
			/* empty */
		}
		run(6);
		run(7);
	}
}

```
