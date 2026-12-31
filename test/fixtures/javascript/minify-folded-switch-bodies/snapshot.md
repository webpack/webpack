## tokenizes: tokens

```
comment[0,75|2,75|0,2]// for[76,79] ([80,81] ;[81,82] name[83,86] ([86,87] num[87,88] )[88,89] ;[89,90] )[91,92] switch[94,100] ([101,102] name[102,105] ([105,106] num[106,107] )[107,108] )[108,109] {[110,111] case[114,118] num[119,120] :[120,121] num[125,126] ;[126,127] break[131,136] ;[136,137] default[140,147] :[147,148] num[152,153] ;[153,154] }[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body: ForStatement[76,157]
    test: CallExpression[83,89]
      callee: Identifier[83,86] name="run"
      arguments: Literal[87,88] value=1 raw="1"
    body: SwitchStatement[94,157]
      discriminant: CallExpression[102,108]
        callee: Identifier[102,105] name="run"
        arguments: Literal[106,107] value=2 raw="2"
      cases[0]: SwitchCase[114,137]
        test: Literal[119,120] value=1 raw="1"
        consequent[0]: ExpressionStatement[125,127]
          expression: Literal[125,126] value=0 raw="0"
        consequent[1]: BreakStatement[131,137]
      cases[1]: SwitchCase[140,154]
        consequent: ExpressionStatement[152,154]
          expression: Literal[152,153] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
for (;run(1);) switch (run(2)) {
  case 1:
    0;
    break;
  default:
    0;
}
```

## prints {"mode":"minify"}: code

```
for(;run(1);)switch(run(2)){case 1:0;break;default:0}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
for(;run(1);)run(2);
```

## prints {"mode":"copy"}: code

```
// A `switch` running only what it tests is that expression, as a body too.
for (; run(1); )
	switch (run(2)) {
		case 1:
			0;
			break;
		default:
			0;
	}

```
