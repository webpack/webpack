## blanks: code

```
class A {
	;                        
	;                                
	a()                             {
		return d;
	}
}
;                                 
function e()                      {
	return "b";
}

```

## writes TypeScript's nodes: tree

```
Program[0,210] sourceType="module"
  body[0]: ClassDeclaration[0,123]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,123]
      body[0]: MethodDefinition[11,36] kind="method"
        key: Identifier[11,12] name="a"
        value: TSEmptyBodyFunctionExpression[12,36]
          returnType: TSTypeAnnotation[14,35]
            typeAnnotation: TSTypeOperator[16,35] operator="keyof"
              typeAnnotation: TSTypeLiteral[22,35]
                members: TSPropertySignature[24,33]
                  key: Identifier[24,25] name="b"
                  typeAnnotation: TSTypeAnnotation[25,33]
                    typeAnnotation: TSNumberKeyword[27,33]
      body[1]: MethodDefinition[38,71] kind="method"
        key: Identifier[38,39] name="a"
        value: TSEmptyBodyFunctionExpression[39,71]
          returnType: TSTypeAnnotation[41,71]
            typeAnnotation: TSUnionType[43,71]
              types[0]: TSTypeReference[43,44]
                typeName: Identifier[43,44] name="c"
              types[1]: TSTypeOperator[47,71] operator="readonly"
                typeAnnotation: TSArrayType[56,71]
                  elementType: TSTypeLiteral[56,69]
                    members: TSPropertySignature[58,67]
                      key: Identifier[58,59] name="b"
                      typeAnnotation: TSTypeAnnotation[59,67]
                        typeAnnotation: TSNumberKeyword[61,67]
      body[2]: MethodDefinition[73,121] kind="method"
        key: Identifier[73,74] name="a"
        value: FunctionExpression[74,121]
          returnType: TSTypeAnnotation[76,104]
            typeAnnotation: TSTypeOperator[78,104] operator="keyof"
              typeAnnotation: TSTypeLiteral[94,104]
                members: TSMethodSignature[96,102] kind="method"
                  key: Identifier[96,97] name="b"
                  returnType: TSTypeAnnotation[99,102]
                    typeAnnotation: TSTypeReference[101,102]
                      typeName: Identifier[101,102] name="c"
          body: BlockStatement[105,121]
            body: ReturnStatement[109,118]
              argument: Identifier[116,117] name="d"
  body[1]: TSDeclareFunction[124,158]
    id: Identifier[133,134] name="e"
    returnType: TSTypeAnnotation[136,157]
      typeAnnotation: TSTypeOperator[138,157] operator="keyof"
        typeAnnotation: TSTypeLiteral[144,157]
          members: TSPropertySignature[146,155]
            key: Identifier[146,147] name="b"
            typeAnnotation: TSTypeAnnotation[147,155]
              typeAnnotation: TSNumberKeyword[149,155]
  body[2]: FunctionDeclaration[159,209]
    id: Identifier[168,169] name="e"
    returnType: TSTypeAnnotation[171,192]
      typeAnnotation: TSTypeOperator[173,192] operator="keyof"
        typeAnnotation: TSTypeLiteral[179,192]
          members: TSPropertySignature[181,190]
            key: Identifier[181,182] name="b"
            typeAnnotation: TSTypeAnnotation[182,190]
              typeAnnotation: TSNumberKeyword[184,190]
    body: BlockStatement[193,209]
      body: ReturnStatement[196,207]
        argument: Literal[203,206] value="b" raw="\"b\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A {
  a(): keyof { b: number };
  a(): c | readonly { b: number }[];
  a(): keyof { b(): c } {
    return d;
  }
}
function e(): keyof { b: number };
function e(): keyof { b: number } {
  return "b";
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A{a():keyof{b:number};a():c|readonly{b:number}[];a():keyof{b():c}{return d}}function e():keyof{b:number};function e():keyof{b:number}{return"b"}
```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[11,12] ;[38,39] name[73,74] ([74,75] )[75,76] {[105,106] return[109,115] name[116,117] ;[117,118] }[120,121] }[122,123] ;[124,125] function[159,167] name[168,169] ([169,170] )[170,171] {[193,194] return[196,202] string[203,206|204,205]="b" ;[206,207] }[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: ClassDeclaration[0,123]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,123]
      body: MethodDefinition[73,121] kind="method"
        key: Identifier[73,74] name="a"
        value: FunctionExpression[74,121]
          body: BlockStatement[105,121]
            body: ReturnStatement[109,118]
              argument: Identifier[116,117] name="d"
  body[1]: FunctionDeclaration[159,209]
    id: Identifier[168,169] name="e"
    body: BlockStatement[193,209]
      body: ReturnStatement[196,207]
        argument: Literal[203,206] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {
    return d;
  }
}
function e() {
  return "b";
}
```

## prints {"mode":"minify"}: code

```
class A{a(){return d}}function e(){return"b"}
```

## prints {"mode":"copy"}: code

```
class A {
	;                        
	;                                
	a()                             {
		return d;
	}
}
;                                 
function e()                      {
	return "b";
}

```
