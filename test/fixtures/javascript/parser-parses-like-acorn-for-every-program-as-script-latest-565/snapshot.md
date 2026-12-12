## tokenizes: tokens

```
{[0,1] {[2,3] name[4,5] }[6,7] }[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: BlockStatement[0,9]
    body: BlockStatement[2,7]
      body: ExpressionStatement[4,5]
        expression: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
{
  {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
{{a}}
```

## prints {"mode":"copy"}: code

```
{ { a } }
```
