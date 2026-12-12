## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[18,23] import[24,30] ([30,31] string[31,37|32,36]="http" )[37,38] ;[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,41] generator
    id: Identifier[10,11] name="a"
    body: BlockStatement[14,41]
      body: ExpressionStatement[18,39]
        expression: YieldExpression[18,38]
          argument: ImportExpression[24,38]
            source: Literal[31,37] value="http" raw="'http'"
```

## prints {"mode":"beautify"}: code

```
function* a() {
  yield import("http");
}
```

## prints {"mode":"minify"}: code

```
function*a(){yield import("http")}
```

## prints {"mode":"copy"}: code

```
function* a() {
  yield import('http');
}

```
