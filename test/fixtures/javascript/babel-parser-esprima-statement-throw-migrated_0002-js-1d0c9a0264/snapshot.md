## tokenizes: tokens

```
throw[0,5] {[6,7] name[8,15] :[15,16] string[17,24|18,23]="Error" }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ThrowStatement[0,26]
    argument: ObjectExpression[6,26]
      properties: Property[8,24] kind="init"
        key: Identifier[8,15] name="message"
        value: Literal[17,24] value="Error" raw="\"Error\""
```

## prints {"mode":"beautify"}: code

```
throw { message: "Error" };
```

## prints {"mode":"minify"}: code

```
throw{message:"Error"};
```

## prints {"mode":"copy"}: code

```
throw { message: "Error" }

```
