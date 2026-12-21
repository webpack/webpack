## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] string[19,21|20,20]="" +/-[21,22] regexp[22,39|23,38]=/(?<a>x)|(?<a>y)/ }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: ReturnStatement[13,39]
        argument: BinaryExpression[19,39] operator="+"
          left: Literal[19,21] raw="\"\""
          right: Literal[22,39] raw="/(?<a>x)|(?<a>y)/"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return "" + /(?<a>x)|(?<a>y)/;
}
```

## prints {"mode":"minify"}: code

```
function f(){return""+/(?<a>x)|(?<a>y)/}
```

## prints {"mode":"copy"}: code

```
function f(){return""+/(?<a>x)|(?<a>y)/}

```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return""+/(?<a>x)|(?<a>y)/}
```
