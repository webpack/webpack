## tokenizes: tokens

```
comment[0,31|2,29|0,2]/* class[32,37] name[38,53] {[54,55] name[57,63] privateId[64,70|65,70]="value" ;[70,71] name[73,79] {[80,81] privateId[82,88|83,88]="value" in[89,91] name[92,101] ([101,102] )[102,103] ;[103,104] }[105,106] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: ClassDeclaration[32,108]
    id: Identifier[38,53] name="KeepClassNotice"
    body: ClassBody[54,108]
      body[0]: PropertyDefinition[57,71] static
        key: PrivateIdentifier[64,70] name="value"
      body[1]: StaticBlock[73,106]
        body: ExpressionStatement[82,104]
          expression: BinaryExpression[82,103] operator="in"
            left: PrivateIdentifier[82,88] name="value"
            right: CallExpression[92,103]
              callee: Identifier[92,101] name="getObject"
```

## prints {"mode":"beautify"}: code

```
class KeepClassNotice {
  static #value;
  static {
    #value in getObject();
  }
}
```

## prints {"mode":"minify"}: code

```
class KeepClassNotice{static#value;static{#value in getObject()}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"format":{"comments":"all"}}: code

```
/*! @license KeepClassNotice */
class KeepClassNotice{static#value;static{#value in getObject()}}
```

## prints {"mode":"copy"}: code

```
/*! @license KeepClassNotice */
class KeepClassNotice {
	static #value;
	static { #value in getObject(); }
}

```
