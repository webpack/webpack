## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] regexp[19,36|20,35]=/(?<a>x)|(?<a>y)/ .[36,37] name[37,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body: ReturnStatement[13,43]
        argument: MemberExpression[19,43]
          object: Literal[19,36] raw="/(?<a>x)|(?<a>y)/"
          property: Identifier[37,43] name="source"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return /(?<a>x)|(?<a>y)/.source;
}
```

## prints {"mode":"minify"}: code

```
function f(){return/(?<a>x)|(?<a>y)/.source}
```

## prints {"mode":"copy"}: code

```
function f(){return/(?<a>x)|(?<a>y)/.source}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return/(?<a>x)|(?<a>y)/.source}
```
