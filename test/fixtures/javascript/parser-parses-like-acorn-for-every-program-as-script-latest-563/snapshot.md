## tokenizes: tokens

```
{[0,1] {[2,3] }[3,4] }[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: BlockStatement[0,6]
    body: BlockStatement[2,4]
```

## prints {"mode":"beautify"}: code

```
{
  {}
}
```

## prints {"mode":"minify"}: code

```
{{}}
```

## prints {"mode":"copy"}: code

```
{ {} }
```
