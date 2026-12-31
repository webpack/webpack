## tokenizes: tokens

```
comment[0,73|2,73|0,2]// if[74,76] ([77,78] name[78,79] )[79,80] switch[82,88] ([89,90] name[90,91] )[91,92] {[93,94] case[97,101] name[102,103] ([103,104] )[104,105] :[105,106] name[110,113] ([113,114] num[114,115] )[115,116] ;[116,117] }[119,120] else[121,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: IfStatement[74,126]
    test: Identifier[78,79] name="a"
    consequent: SwitchStatement[82,120]
      discriminant: Identifier[90,91] name="b"
      cases: SwitchCase[97,117]
        test: CallExpression[102,105]
          callee: Identifier[102,103] name="c"
        consequent: ExpressionStatement[110,117]
          expression: CallExpression[110,116]
            callee: Identifier[110,113] name="run"
            arguments: Literal[114,115] value=1 raw="1"
    alternate: EmptyStatement[125,126]
```

## prints {"mode":"beautify"}: code

```
if (a) switch (b) {
  case c():
    run(1);
} else ;
```

## prints {"mode":"minify"}: code

```
if(a)switch(b){case c():run(1)}else;
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
a&&b===c()&&run(1);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
a&&b===c()&&run(1);
```

## prints {"mode":"copy"}: code

```
// An `else` of an empty statement leaves the `switch` as no `else` does.
if (a)
	switch (b) {
		case c():
			run(1);
	}
else;

```
