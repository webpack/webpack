## tokenizes: tokens

```
comment[0,45|2,45|0,2]// comment[46,57|48,55|46,48]/* if[58,60] ([61,62] name[62,63] ([63,64] )[64,65] )[65,66] if[67,69] ([70,71] num[71,72] )[72,73] name[74,77] ([77,78] num[78,79] )[79,80] ;[80,81] name[82,85] ([85,86] num[86,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: IfStatement[58,81]
    test: CallExpression[62,65]
      callee: Identifier[62,63] name="a"
    consequent: IfStatement[67,81]
      test: Literal[71,72] value=0 raw="0"
      consequent: ExpressionStatement[74,81]
        expression: CallExpression[74,80]
          callee: Identifier[74,77] name="run"
          arguments: Literal[78,79] value=1 raw="1"
  body[1]: ExpressionStatement[82,89]
    expression: CallExpression[82,88]
      callee: Identifier[82,85] name="run"
      arguments: Literal[86,87] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (a()) if (0) run(1);
run(2);
```

## prints {"mode":"minify"}: code

```
if(a())if(0)run(1);run(2);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
/*! kept */if(a());run(2);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
/*! kept */if(a());run(2);
```

## prints {"mode":"copy"}: code

```
// An `if` that goes joins no test before it.
/*! kept */ if (a()) if (0) run(1);
run(2);

```
