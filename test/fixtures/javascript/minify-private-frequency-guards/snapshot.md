## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[13,18|14,18]="kept" =[19,20] num[21,22] ;[22,23] name[25,29] ([29,30] )[30,31] {[32,33] return[34,40] name[41,45] ([45,46] string[46,58|47,57]="this.#kept" )[58,59] ;[59,60] }[61,62] }[63,64] name[65,72] .[72,73] name[73,76] ([76,77] new[77,80] name[81,84] ([84,85] )[85,86] .[86,87] name[87,91] ([91,92] )[92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ClassDeclaration[0,64]
    id: Identifier[6,9] name="Box"
    body: ClassBody[10,64]
      body[0]: PropertyDefinition[13,23]
        key: PrivateIdentifier[13,18] name="kept"
        value: Literal[21,22] value=7 raw="7"
      body[1]: MethodDefinition[25,62] kind="method"
        key: Identifier[25,29] name="read"
        value: FunctionExpression[29,62]
          body: BlockStatement[32,62]
            body: ReturnStatement[34,60]
              argument: CallExpression[41,59]
                callee: Identifier[41,45] name="eval"
                arguments: Literal[46,58] value="this.#kept" raw="\"this.#kept\""
  body[1]: ExpressionStatement[65,95]
    expression: CallExpression[65,94]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,93]
        callee: MemberExpression[77,91]
          object: NewExpression[77,86]
            callee: Identifier[81,84] name="Box"
          property: Identifier[87,91] name="read"
```

## prints {"mode":"beautify"}: code

```
class Box {
  #kept=7;
  read() {
    return eval("this.#kept");
  }
}
console.log((new Box()).read());
```

## prints {"mode":"minify"}: code

```
class Box{#kept=7;read(){return eval("this.#kept")}}console.log((new Box).read());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2022}: code

```
class Box{#kept=7;read(){return eval(`this.#kept`)}}console.log((new Box).read());
```

## prints {"mode":"minify","compress":{},"mangle":{"keepFnames":true},"ecma":2022}: code

```
class Box{#kept=7;read(){return eval(`this.#kept`)}}console.log((new Box).read());
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2022}: code

```
class Box{#kept=7;read(){return eval("this.#kept")}}console.log((new Box).read());
```

## prints {"mode":"copy"}: code

```
class Box {
	#kept = 7;
	read() { return eval("this.#kept"); }
}
console.log(new Box().read());

```
