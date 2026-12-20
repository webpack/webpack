## tokenizes: tokens

```
function[0,8] name[9,12] ([13,14] )[14,15] {[16,17] string[20,30|21,29]="use smth" num[33,34] +/-[34,35] num[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[16,39]
      body[0]: ExpressionStatement[20,30] directive="use smth"
        expression: Literal[20,30] value="use smth" raw="\"use smth\""
      body[1]: ExpressionStatement[33,37]
        expression: BinaryExpression[33,36] operator="+"
          left: Literal[33,34] value=1 raw="1"
          right: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  "use smth";
  1 + 1;
}
```

## prints {"mode":"minify"}: code

```
function foo(){"use smth";1+1}
```

## prints {"mode":"copy"}: code

```
function foo () {
  "use smth"
  1+1;
}

```
