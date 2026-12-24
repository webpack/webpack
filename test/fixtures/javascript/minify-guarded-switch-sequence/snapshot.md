## tokenizes: tokens

```
comment[0,77|2,77|0,2]// if[78,80] ([81,82] name[82,83] )[83,84] switch[86,92] ([93,94] name[94,95] )[95,96] {[97,98] case[101,105] name[106,107] :[107,108] name[112,115] ([115,116] num[116,117] )[117,118] ,[118,119] num[120,121] ;[121,122] }[124,125] if[126,128] ([129,130] name[130,131] )[131,132] if[134,136] ([137,138] name[138,139] )[139,140] switch[143,149] ([150,151] name[151,152] )[152,153] {[154,155] case[159,163] name[164,165] :[165,166] name[171,174] ([174,175] num[175,176] )[176,177] ,[177,178] num[179,180] ;[180,181] }[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: IfStatement[78,125]
    test: Identifier[82,83] name="a"
    consequent: SwitchStatement[86,125]
      discriminant: Identifier[94,95] name="b"
      cases: SwitchCase[101,122]
        test: Identifier[106,107] name="c"
        consequent: ExpressionStatement[112,122]
          expression: SequenceExpression[112,121]
            expressions[0]: CallExpression[112,118]
              callee: Identifier[112,115] name="run"
              arguments: Literal[116,117] value=4 raw="4"
            expressions[1]: Literal[120,121] value=0 raw="0"
  body[1]: IfStatement[126,185]
    test: Identifier[130,131] name="a"
    consequent: IfStatement[134,185]
      test: Identifier[138,139] name="b"
      consequent: SwitchStatement[143,185]
        discriminant: Identifier[151,152] name="c"
        cases: SwitchCase[159,181]
          test: Identifier[164,165] name="d"
          consequent: ExpressionStatement[171,181]
            expression: SequenceExpression[171,180]
              expressions[0]: CallExpression[171,177]
                callee: Identifier[171,174] name="run"
                arguments: Literal[175,176] value=5 raw="5"
              expressions[1]: Literal[179,180] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
if (a) switch (b) {
  case c:
  run(4), 0;
}
if (a) if (b) switch (c) {
  case d:
  run(5), 0;
}
```

## prints {"mode":"minify"}: code

```
if(a)switch(b){case c:run(4),0}if(a)if(b)switch(c){case d:run(5),0}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
a&&b===c&&run(4),a&&b&&c===d&&run(5);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
if(a)if(b===c)run(4),0;if(a&&b)if(c===d)run(5),0;
```

## prints {"mode":"copy"}: code

```
// A `switch` whose case is a sequence joins the test of each `if` around it.
if (a)
	switch (b) {
		case c:
			run(4), 0;
	}
if (a)
	if (b)
		switch (c) {
			case d:
				run(5), 0;
		}

```
