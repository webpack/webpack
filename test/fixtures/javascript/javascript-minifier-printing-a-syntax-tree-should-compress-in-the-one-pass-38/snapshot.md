## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[14,20] void[21,25] name[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body: ReturnStatement[14,27]
        argument: UnaryExpression[21,27] prefix operator="void"
          argument: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return void a;
}
```

## prints {"mode":"minify"}: code

```
function f(){return void a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){a}
```

## prints {"mode":"copy"}: code

```
function f(){ return void a }
```
