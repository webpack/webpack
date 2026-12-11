## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] extends[15,22] ([23,24] this[24,28] ==/!=/===/!==[29,32] name[33,42] ?[43,44] name[45,46] :[47,48] name[49,50] )[50,51] {[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExportNamedDeclaration[0,54]
    declaration: ClassDeclaration[7,54]
      id: Identifier[13,14] name="A"
      superClass: ConditionalExpression[24,50]
        test: BinaryExpression[24,42] operator="==="
          left: ThisExpression[24,28]
          right: Identifier[33,42] name="undefined"
        consequent: Identifier[45,46] name="B"
        alternate: Identifier[49,50] name="B"
      body: ClassBody[52,54]
```

## prints {"mode":"beautify"}: code

```
export class A extends(this === undefined ? B : B){}
```

## prints {"mode":"minify"}: code

```
export class A extends(this===undefined?B:B){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export class A extends B{}
```

## prints {"mode":"copy"}: code

```
export class A extends (this === undefined ? B : B) {}
```
