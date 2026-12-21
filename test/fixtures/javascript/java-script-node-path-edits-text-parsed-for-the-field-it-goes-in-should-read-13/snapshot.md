## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] }[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ClassDeclaration[0,9]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,9]
```

## prints {"mode":"beautify"}: code

```
class A {}
```

## prints {"mode":"minify"}: code

```
class A{}
```

## prints {"mode":"copy"}: code

```
class A{}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ClassBody"],"exit":false,"at":[{"type":"ClassBody","do":"insert","args":[{"Field":"body"},"#x = 1; static { this.#x; }"]}]}}: code

```
class A{#x=1;static{this.#x}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ClassBody"],"exit":false,"at":[{"type":"ClassBody","do":"insert","args":[{"Field":"body"},"#x = 1; static { this.#x; }"]}]}}: visits

```
ClassBody[7,9] !insert
```
