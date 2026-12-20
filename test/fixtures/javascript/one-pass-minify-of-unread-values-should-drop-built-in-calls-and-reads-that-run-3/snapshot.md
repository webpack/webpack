## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,31] ,[31,32] name[32,37] .[37,38] name[38,47] .[47,48] name[48,53] ,[53,54] name[54,60] .[60,61] name[61,70] .[70,71] name[71,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ExpressionStatement[0,75]
    expression: SequenceExpression[0,75]
      expressions[0]: MemberExpression[0,31]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,31] name="hasOwnProperty"
      expressions[1]: MemberExpression[32,53]
        object: MemberExpression[32,47]
          object: Identifier[32,37] name="Array"
          property: Identifier[38,47] name="prototype"
        property: Identifier[48,53] name="slice"
      expressions[2]: MemberExpression[54,75]
        object: MemberExpression[54,70]
          object: Identifier[54,60] name="String"
          property: Identifier[61,70] name="prototype"
        property: Identifier[71,75] name="trim"
```

## prints {"mode":"beautify"}: code

```
Object.prototype.hasOwnProperty, Array.prototype.slice, String.prototype.trim;
```

## prints {"mode":"minify"}: code

```
Object.prototype.hasOwnProperty,Array.prototype.slice,String.prototype.trim;
```

## prints {"mode":"copy"}: code

```
Object.prototype.hasOwnProperty,Array.prototype.slice,String.prototype.trim
```
