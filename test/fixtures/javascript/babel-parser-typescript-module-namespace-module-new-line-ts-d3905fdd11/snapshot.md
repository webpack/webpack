## tokenizes: tokens

```
name[0,6] name[7,10] {[11,12] }[12,13] name[15,21] string[22,25|23,24]="m" {[26,27] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: Identifier[0,6] name="module"
  body[1]: ExpressionStatement[7,10]
    expression: Identifier[7,10] name="Foo"
  body[2]: BlockStatement[11,13]
  body[3]: ExpressionStatement[15,21]
    expression: Identifier[15,21] name="module"
  body[4]: ExpressionStatement[22,25]
    expression: Literal[22,25] value="m" raw="'m'"
  body[5]: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
module;
Foo;
{}

module;
"m";
{}
```

## prints {"mode":"minify"}: code

```
module;Foo;{}module;"m";{}
```

## prints {"mode":"copy"}: code

```
module
Foo
{}

module
'm'
{}

```
