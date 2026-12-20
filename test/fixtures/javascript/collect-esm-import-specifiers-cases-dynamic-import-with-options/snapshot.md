## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" ,[12,13] {[14,15] with[16,20] :[20,21] {[22,23] name[24,28] :[28,29] string[30,36|31,35]="json" }[37,38] }[39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: ImportExpression[0,41]
      source: Literal[7,12] value="./a" raw="\"./a\""
      options: ObjectExpression[14,40]
        properties: Property[16,38] kind="init"
          key: Identifier[16,20] name="with"
          value: ObjectExpression[22,38]
            properties: Property[24,36] kind="init"
              key: Identifier[24,28] name="type"
              value: Literal[30,36] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import("./a", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import("./a",{with:{type:"json"}});
```
