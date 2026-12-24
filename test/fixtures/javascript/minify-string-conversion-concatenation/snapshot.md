## tokenizes: tokens

```
([0,1] name[1,2] +/-[3,4] string[5,7|6,6]="" )[7,8] +/-[9,10] ([11,12] name[12,13] +/-[14,15] string[16,18|17,17]="" )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: BinaryExpression[0,19] operator="+"
      left: BinaryExpression[1,7] operator="+"
        left: Identifier[1,2] name="a"
        right: Literal[5,7] raw="''"
      right: BinaryExpression[12,18] operator="+"
        left: Identifier[12,13] name="b"
        right: Literal[16,18] raw="''"
```

## prints {"mode":"beautify"}: code

```
a + "" + (b + "");
```

## prints {"mode":"minify"}: code

```
a+""+(b+"");
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
a+``+b;
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"evaluate":false},"mangle":false}: code

```
a+``,b+``;
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"side_effects":false},"mangle":false}: code

```
a+``+b;
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"defaults":false},"mangle":false}: code

```
a+``,b+``;
```

## prints {"mode":"copy"}: code

```
(a + '') + (b + '')
```
