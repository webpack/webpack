## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] string[5,9|6,8]="a'" ,[9,10] string[11,15|12,14]="b\"" ,[15,16] string[17,24|18,23]="'\"\"" ,[24,25] string[26,29|27,28]="c" ,[29,30] string[31,34|32,33]="d" ][34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: AssignmentExpression[0,35] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,35]
        elements[0]: Literal[5,9] value="a'" raw="\"a'\""
        elements[1]: Literal[11,15] value="b\"" raw="'b\"'"
        elements[2]: Literal[17,24] value="'\"\"" raw="\"'\\\"\\\"\""
        elements[3]: Literal[26,29] value="c" raw="'c'"
        elements[4]: Literal[31,34] value="d" raw="\"d\""
```

## prints {"mode":"beautify"}: code

```
x = ["a'", 'b"', '\'""', "c", "d"];
```

## prints {"mode":"minify"}: code

```
x=["a'",'b"','\'""',"c","d"];
```

## prints {"mode":"minify","format":{"quote_style":2}}: code

```
x=["a'","b\"","'\"\"","c","d"];
```

## prints {"mode":"minify","format":{"quote_style":3}}: code

```
x=["a'",'b"',"'\"\"",'c',"d"];
```

## prints {"mode":"copy"}: code

```
x = ["a'", 'b"', "'\"\"", 'c', "d"]
```
