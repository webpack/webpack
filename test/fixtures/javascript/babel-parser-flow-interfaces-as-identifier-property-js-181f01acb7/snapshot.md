## tokenizes: tokens

```
([0,1] {[1,2] name[5,14] :[14,15] string[16,21|17,20]="foo" }[22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ObjectExpression[1,23]
      properties: Property[5,21] kind="init"
        key: Identifier[5,14] name="interface"
        value: Literal[16,21] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
(
  {
    interface: "foo"
  }
);
```

## prints {"mode":"minify"}: code

```
({interface:"foo"});
```

## prints {"mode":"copy"}: code

```
({
  interface: "foo"
});

```
