## tokenizes: tokens

```
comment[0,78|2,78|0,2]// if[79,81] ([82,83] name[83,84] )[84,85] switch[87,93] ([94,95] ([95,96] name[96,97] =[98,99] num[100,101] )[101,102] )[102,103] {[104,105] case[108,112] name[113,114] ([114,115] )[115,116] :[116,117] name[121,124] ([124,125] num[125,126] )[126,127] ;[127,128] }[130,131] if[132,134] ([135,136] name[136,137] )[137,138] if[140,142] ([143,144] name[144,145] )[145,146] switch[149,155] ([156,157] ([157,158] name[158,159] =[160,161] num[162,163] )[163,164] )[164,165] {[166,167] case[171,175] name[176,179] ([179,180] )[180,181] :[181,182] name[187,190] ([190,191] num[191,192] )[192,193] ;[193,194] }[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: IfStatement[79,131]
    test: Identifier[83,84] name="a"
    consequent: SwitchStatement[87,131]
      discriminant: AssignmentExpression[96,101] operator="="
        left: Identifier[96,97] name="b"
        right: Literal[100,101] value=1 raw="1"
      cases: SwitchCase[108,128]
        test: CallExpression[113,116]
          callee: Identifier[113,114] name="c"
        consequent: ExpressionStatement[121,128]
          expression: CallExpression[121,127]
            callee: Identifier[121,124] name="run"
            arguments: Literal[125,126] value=2 raw="2"
  body[1]: IfStatement[132,198]
    test: Identifier[136,137] name="a"
    consequent: IfStatement[140,198]
      test: Identifier[144,145] name="b"
      consequent: SwitchStatement[149,198]
        discriminant: AssignmentExpression[158,163] operator="="
          left: Identifier[158,159] name="c"
          right: Literal[162,163] value=1 raw="1"
        cases: SwitchCase[171,194]
          test: CallExpression[176,181]
            callee: Identifier[176,179] name="run"
          consequent: ExpressionStatement[187,194]
            expression: CallExpression[187,193]
              callee: Identifier[187,190] name="run"
              arguments: Literal[191,192] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
if (a) switch (b = 1) {
  case c():
  run(2);
}
if (a) if (b) switch (c = 1) {
  case run():
  run(3);
}
```

## prints {"mode":"minify"}: code

```
if(a)switch(b=1){case c():run(2)}if(a)if(b)switch(c=1){case run():run(3)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
if(a)switch(b=1){case c():run(2)}if(a&&b)switch(c=1){case run():run(3)}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
if(a)switch(b=1){case c():run(2)}if(a&&b)switch(c=1){case run():run(3)}
```

## prints {"mode":"copy"}: code

```
// A `switch` testing an assignment stays one, so its `if`s keep their braces.
if (a)
	switch ((b = 1)) {
		case c():
			run(2);
	}
if (a)
	if (b)
		switch ((c = 1)) {
			case run():
				run(3);
		}

```
