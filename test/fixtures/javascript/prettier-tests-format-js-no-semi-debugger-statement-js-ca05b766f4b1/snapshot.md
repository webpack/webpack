## tokenizes: tokens

```
debugger[0,8] comment[10,15|12,15|10,12]// ;[16,17] [[17,18] ][18,19] debugger[21,29] comment[31,36|33,36|31,33]// ;[37,38] name[38,41] comment[43,61|45,61|43,45]// debugger[62,70] ;[72,73] [[73,74] ][74,75] debugger[77,85] comment[86,99|88,97|86,88]/* ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: DebuggerStatement[0,17]
  body[1]: ExpressionStatement[17,19]
    expression: ArrayExpression[17,19]
  body[2]: DebuggerStatement[21,38]
  body[3]: ExpressionStatement[38,41]
    expression: Identifier[38,41] name="foo"
  body[4]: DebuggerStatement[62,73]
  body[5]: ExpressionStatement[73,75]
    expression: ArrayExpression[73,75]
  body[6]: DebuggerStatement[77,101]
```

## prints {"mode":"beautify"}: code

```
debugger;
[];

debugger;
foo;
debugger;
[];

debugger;
```

## prints {"mode":"minify"}: code

```
debugger;[];debugger;foo;debugger;[];debugger;
```

## prints {"mode":"copy"}: code

```
debugger

// 11
;[]

debugger

// 21
;foo

// prettier-ignore
debugger

;[]

debugger /* comment */ ;

```
