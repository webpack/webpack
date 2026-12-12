## tokenizes: tokens

```
import[0,6] ([6,7] ([7,8] ([8,9] )[9,10] =>[11,13] {[14,15] return[16,22] string[23,28|24,27]="foo" }[29,30] )[30,31] ([31,32] name[32,33] ,[33,34] name[35,36] )[36,37] ,[37,38] name[39,49] )[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: ImportExpression[0,50]
      source: CallExpression[7,37]
        callee: ArrowFunctionExpression[8,30]
          body: BlockStatement[14,30]
            body: ReturnStatement[16,28]
              argument: Literal[23,28] value="foo" raw="\"foo\""
        arguments[0]: Identifier[32,33] name="x"
        arguments[1]: Identifier[35,36] name="y"
      options: Identifier[39,49] name="attributes"
```

## prints {"mode":"beautify"}: code

```
import((() => "foo")(x, y), attributes);
```

## prints {"mode":"minify"}: code

```
import((()=>"foo")(x,y),attributes);
```

## prints {"mode":"copy"}: code

```
import((() => { return "foo" })(x, y), attributes)
```
