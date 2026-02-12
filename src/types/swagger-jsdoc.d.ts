declare module "swagger-jsdoc" {
  export interface OAS3Definition {
    openapi: string;
    info: {
      title: string;
      version: string;
      description?: string;
    };
    servers?: Array<{ url: string; description?: string }>;
    components?: Record<string, unknown>;
    [key: string]: unknown;
  }

  export interface Options {
    definition?: OAS3Definition;
    swaggerDefinition?: OAS3Definition;
    apis?: string[];
    failOnErrors?: boolean;
    [key: string]: unknown;
  }

  /**
   * Returns validated Swagger specification in JSON format.
   */
  function swaggerJSDoc(options?: Options): object;

  export default swaggerJSDoc;
}
