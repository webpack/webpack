## blanks: code

```
class A extends B    {}
class D extends E.F                         {}
class L    extends N    {}
class O              {}
;                               

```

## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[21,22] }[22,23] class[24,29] name[30,31] extends[32,39] name[40,41] .[41,42] name[42,43] {[68,69] }[69,70] class[71,76] name[77,78] extends[82,89] name[90,91] {[95,96] }[96,97] class[98,103] name[104,105] {[119,120] }[120,121] ;[122,123] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[21,23]
  body[1]: ClassDeclaration[24,70]
    id: Identifier[30,31] name="D"
    superClass: MemberExpression[40,43]
      object: Identifier[40,41] name="E"
      property: Identifier[42,43] name="F"
    body: ClassBody[68,70]
  body[2]: ClassDeclaration[71,97]
    id: Identifier[77,78] name="L"
    superClass: Identifier[90,91] name="N"
    body: ClassBody[95,97]
  body[3]: ClassDeclaration[98,121]
    id: Identifier[104,105] name="O"
    body: ClassBody[119,121]
```

## prints {"mode":"beautify"}: code

```
class A extends B {}
class D extends E.F {}
class L extends N {}
class O {}
```

## prints {"mode":"minify"}: code

```
class A extends B{}class D extends E.F{}class L extends N{}class O{}
```

## prints {"mode":"copy"}: code

```
class A extends B    {}
class D extends E.F                         {}
class L    extends N    {}
class O              {}
;                               

```

## writes TypeScript's nodes: tree

```
Program[0,155] sourceType="module"
  body[0]: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    superTypeArguments: TSTypeParameterInstantiation[17,20]
      params: TSTypeReference[18,19]
        typeName: Identifier[18,19] name="C"
    body: ClassBody[21,23]
  body[1]: ClassDeclaration[24,70]
    id: Identifier[30,31] name="D"
    superClass: MemberExpression[40,43]
      object: Identifier[40,41] name="E"
      property: Identifier[42,43] name="F"
    superTypeArguments: TSTypeParameterInstantiation[43,46]
      params: TSTypeReference[44,45]
        typeName: Identifier[44,45] name="G"
    implements[0]: TSClassImplements[58,64]
      expression: MemberExpression[58,61]
        object: Identifier[58,59] name="H"
        property: Identifier[60,61] name="I"
      typeArguments: TSTypeParameterInstantiation[61,64]
        params: TSTypeReference[62,63]
          typeName: Identifier[62,63] name="J"
    implements[1]: TSClassImplements[66,67]
      expression: Identifier[66,67] name="K"
    body: ClassBody[68,70]
  body[2]: ClassDeclaration[71,97]
    id: Identifier[77,78] name="L"
    typeParameters: TSTypeParameterDeclaration[78,81]
      params: TSTypeParameter[79,80]
        name: Identifier[79,80] name="M"
    superClass: Identifier[90,91] name="N"
    superTypeArguments: TSTypeParameterInstantiation[91,94]
      params: TSTypeReference[92,93]
        typeName: Identifier[92,93] name="M"
    body: ClassBody[95,97]
  body[3]: ClassDeclaration[98,121]
    id: Identifier[104,105] name="O"
    implements: TSClassImplements[117,118]
      expression: Identifier[117,118] name="P"
    body: ClassBody[119,121]
  body[4]: TSInterfaceDeclaration[122,154]
    id: Identifier[132,133] name="Q"
    extends[0]: TSInterfaceHeritage[142,148]
      expression: MemberExpression[142,145]
        object: Identifier[142,143] name="R"
        property: Identifier[144,145] name="S"
      typeArguments: TSTypeParameterInstantiation[145,148]
        params: TSTypeReference[146,147]
          typeName: Identifier[146,147] name="T"
    extends[1]: TSInterfaceHeritage[150,151]
      expression: Identifier[150,151] name="U"
    body: TSInterfaceBody[152,154]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A extends B<C> {}
class D extends E.F<G> implements H.I<J>, K {}
class L<M> extends N<M> {}
class O implements P {}
interface Q extends R.S<T>, U {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A extends B<C>{}class D extends E.F<G>implements H.I<J>,K{}class L<M>extends N<M>{}class O implements P{}interface Q extends R.S<T>,U{}
```
