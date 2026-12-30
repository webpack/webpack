## blanks: errors

```
error[22,23]:declaration-missing-initializer
```

## writes TypeScript's nodes: tree

```
Program[0,74] sourceType="module"
  body[0]: ExportNamedDeclaration[0,31] exportKind="value"
    declaration: VariableDeclaration[7,31] kind="const"
      declarations: VariableDeclarator[13,30]
        id: Identifier[13,30] name="annotated"
          typeAnnotation: TSTypeAnnotation[22,30]
            typeAnnotation: TSStringKeyword[24,30]
  body[1]: VariableDeclaration[32,73] kind="const"
    declarations: VariableDeclarator[38,72]
      id: ObjectPattern[38,72]
        properties[0]: Property[40,41] shorthand kind="init"
          key: Identifier[40,41] name="a"
          value: Identifier[40,41] name="a"
        properties[1]: Property[43,44] shorthand kind="init"
          key: Identifier[43,44] name="b"
          value: Identifier[43,44] name="b"
        typeAnnotation: TSTypeAnnotation[46,72]
          typeAnnotation: TSTypeLiteral[48,72]
            members[0]: TSPropertySignature[50,60]
              key: Identifier[50,51] name="a"
              typeAnnotation: TSTypeAnnotation[51,59]
                typeAnnotation: TSStringKeyword[53,59]
            members[1]: TSPropertySignature[61,70]
              key: Identifier[61,62] name="b"
              typeAnnotation: TSTypeAnnotation[62,70]
                typeAnnotation: TSStringKeyword[64,70]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export const annotated: string;
const { a, b }: { a: string; b: string };
```

## prints {"typescript":true,"mode":"minify"}: code

```
export const annotated:string;const{a,b}:{a:string;b:string};
```
