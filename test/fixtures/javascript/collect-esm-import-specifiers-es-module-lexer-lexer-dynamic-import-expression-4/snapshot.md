## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="foo" +/-[13,14] comment[15,28|17,26|15,17]/* string[29,34|30,33]="bar" )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ImportExpression[0,35]
      source: BinaryExpression[7,34] operator="+"
        left: Literal[7,12] value="foo" raw="\"foo\""
        right: Literal[29,34] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
import("foo" + "bar");
```

## prints {"mode":"minify"}: code

```
import("foo"+"bar");
```

## prints {"mode":"copy"}: code

```
import("foo" + /* comment */ "bar")
```
