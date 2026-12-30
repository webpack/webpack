## tokenizes: tokens

```
comment[0,53|2,53|0,2]// if[54,56] ([57,58] name[58,63] )[63,64] switch[66,72] ([73,74] name[74,79] )[79,80] {[81,82] case[85,89] num[90,91] :[91,92] name[96,100] ([100,101] )[101,102] ;[102,103] }[105,106] else[107,111] name[112,119] .[119,120] name[120,123] ([123,124] string[124,129|125,128]="off" )[129,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: IfStatement[54,131]
    test: Identifier[58,63] name="debug"
    consequent: SwitchStatement[66,106]
      discriminant: Identifier[74,79] name="level"
      cases: SwitchCase[85,103]
        test: Literal[90,91] value=1 raw="1"
        consequent: ExpressionStatement[96,103]
          expression: CallExpression[96,102]
            callee: Identifier[96,100] name="warn"
    alternate: ExpressionStatement[112,131]
      expression: CallExpression[112,130]
        callee: MemberExpression[112,123]
          object: Identifier[112,119] name="console"
          property: Identifier[120,123] name="log"
        arguments: Literal[124,129] value="off" raw="\"off\""
```

## prints {"mode":"beautify"}: code

```
if (debug) switch (level) {
  case 1:
    warn();
} else console.log("off");
```

## prints {"mode":"minify"}: code

```
if(debug)switch(level){case 1:warn()}else console.log("off");
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":{}}: code

```
debug&&level===1&&warn();
```

## prints {"mode":"minify","compress":{"drop_console":true,"side_effects":false},"mangle":false}: code

```
debug&&level===1&&warn();
```

## prints {"mode":"copy"}: code

```
// A `switch` an `if` holds, its `else` only logging.
if (debug)
	switch (level) {
		case 1:
			warn();
	}
else console.log("off");

```
