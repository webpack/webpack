## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] _=[4,6] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="+="
      left: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      right: Identifier[7,8] name="c"
```

## prints {"mode":"beautify"}: code

```
a.b += c;
```

## prints {"mode":"minify"}: code

```
a.b+=c;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 0#1, c 7#1
```
