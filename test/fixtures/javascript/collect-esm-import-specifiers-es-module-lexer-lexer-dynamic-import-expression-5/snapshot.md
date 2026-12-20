## tokenizes: tokens

```
import[0,6] ([6,7] ([7,8] ([8,9] )[9,10] =>[11,13] {[14,15] return[16,22] string[23,28|24,27]="foo" }[29,30] )[30,31] ([31,32] )[32,33] comment[34,47|36,45|34,36]/* )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: ImportExpression[0,48]
      source: CallExpression[7,33]
        callee: ArrowFunctionExpression[8,30]
          body: BlockStatement[14,30]
            body: ReturnStatement[16,28]
              argument: Literal[23,28] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import((() => "foo")());
```

## prints {"mode":"minify"}: code

```
import((()=>"foo")());
```

## prints {"mode":"copy"}: code

```
import((() => { return "foo" })() /* comment */)
```
