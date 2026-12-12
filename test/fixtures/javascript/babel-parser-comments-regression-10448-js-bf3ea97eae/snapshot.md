## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] [[13,14] name[14,17] ,[17,18] comment[19,33|21,31|19,21]/* ,[33,34] comment[35,49|37,47|35,37]/* ][49,50] )[50,51] {[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,12] name="foo"
    params: ArrayPattern[13,50]
      elements[0]: Identifier[14,17] name="foo"
      elements[1]: null
    body: BlockStatement[52,55]
```

## prints {"mode":"beautify"}: code

```
function foo([foo, ,]) {}
```

## prints {"mode":"minify"}: code

```
function foo([foo,,]){}
```

## prints {"mode":"copy"}: code

```
function foo([foo, /* not used */, /* not used */]) {
}
```
