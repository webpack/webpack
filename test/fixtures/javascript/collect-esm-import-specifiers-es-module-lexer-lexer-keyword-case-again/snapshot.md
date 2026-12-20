## tokenizes: tokens

```
if[0,2] ([3,4] name[4,6] /[7,8] num[9,10] )[10,11] {[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,14]
    test: BinaryExpression[4,10] operator="/"
      left: Identifier[4,6] name="of"
      right: Literal[9,10] value=2 raw="2"
    consequent: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
if (of / 2) {}
```

## prints {"mode":"minify"}: code

```
if(of/2){}
```
