## tokenizes: tokens

```
comment[0,74|2,74|0,2]// if[75,77] ([78,79] name[79,80] )[80,81] if[82,84] ([85,86] name[86,87] ([87,88] )[88,89] ||[90,92] num[93,94] )[94,95] for[96,99] ([100,101] ;[101,102] name[103,106] ([106,107] num[107,108] )[108,109] ;[109,110] )[111,112] name[113,116] ([116,117] num[117,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: IfStatement[75,120]
    test: Identifier[79,80] name="a"
    consequent: IfStatement[82,120]
      test: LogicalExpression[86,94] operator="||"
        left: CallExpression[86,89]
          callee: Identifier[86,87] name="b"
        right: Literal[93,94] value=0 raw="0"
      consequent: ForStatement[96,120]
        test: CallExpression[103,109]
          callee: Identifier[103,106] name="run"
          arguments: Literal[107,108] value=1 raw="1"
        body: ExpressionStatement[113,120]
          expression: CallExpression[113,119]
            callee: Identifier[113,116] name="run"
            arguments: Literal[117,118] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (a) if (b() || 0) for (;run(1);) run(2);
```

## prints {"mode":"minify"}: code

```
if(a)if(b()||0)for(;run(1);)run(2);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
if(a&&b())for(;run(1);)run(2);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
if(a&&b())for(;run(1);)run(2);
```

## prints {"mode":"copy"}: code

```
// An `if` whose test prints as one of its operands joins the test before.
if (a) if (b() || 0) for (; run(1); ) run(2);

```
