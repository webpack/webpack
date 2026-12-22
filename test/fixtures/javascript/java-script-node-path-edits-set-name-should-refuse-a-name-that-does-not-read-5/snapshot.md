## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] new[13,16] .[16,17] name[17,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,24]
      body: ExpressionStatement[13,23]
        expression: MetaProperty[13,23]
          meta: Identifier[13,16] name="new"
          property: Identifier[17,23] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  new.target;
}
```

## prints {"mode":"minify"}: code

```
function f(){new.target}
```

## prints {"mode":"copy"}: code

```
function f(){new.target}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"target","do":"setName","args":["x"]}]}}: code

```
function f(){new.target}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"target","do":"setName","args":["x"]}]}}: visits

```
Identifier[9,10]
Identifier[13,16]
Identifier[17,23] !setName: javascript syntax: a MetaProperty's names are its syntax; replace it instead
```
